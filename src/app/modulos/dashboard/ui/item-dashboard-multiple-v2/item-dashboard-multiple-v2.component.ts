import { DecimalPipe, KeyValuePipe, NgClass, NgStyle } from '@angular/common';
import { Component, computed, inject, input, output, signal } from '@angular/core';
import { BarChartData, BarChartItem, Dashboard, DonutSegmentItem, ViewMode } from '@dashboard/models/dashboard.model';

@Component({
  selector: 'app-item-dashboard-multiple-v2',
  imports: [NgClass, KeyValuePipe, DecimalPipe],
  templateUrl: './item-dashboard-multiple-v2.component.html',
  styleUrl: './item-dashboard-multiple-v2.component.scss'
})
export class ItemDashboardMultipleV2Component {

  data          = input<Dashboard[]>([])
  titulo        = input<string>('')
  textClass     = input<string>('text-white')
  colorClass    = input<string>('')
  keyValue      = input<string>('value')
  keyDescri     = input<string>('descri')
  complemento   = input<string>('')
  isDesplegable = input<boolean>(false)
  isLoading     = input<boolean>(false)
  viewMode      = input<ViewMode>('cards')

  showContent = signal<boolean>(false)

  emit        = output<Dashboard>()
  emitContent = output<string>()

  private dp = inject(DecimalPipe)

  dataGroup = computed(() => this.groupBy<any>(this.data(), 'GROUP'))

  filteredDataGroup = computed(() => {
    const grouped = this.dataGroup()
    const result: Record<string, any[]> = {}
    for (const key of Object.keys(grouped)) {
      const items = grouped[key].filter((item: any) => item[this.keyValue()] > 0)
      if (items.length > 0) result[key] = items
    }
    return result
  })

  flatFilteredData = computed(() => {
    const result: any[] = []
    const groups = this.filteredDataGroup()
    for (const key of Object.keys(groups)) {
      for (const item of groups[key]) result.push(item)
    }
    return result
  })

  totalItems = computed(() =>
    this.data().reduce((sum, item: any) => sum + (item[this.keyValue()] || 0), 0)
  )

  maxValue = computed(() => {
    const vals = this.data()
      .filter((item: any) => item[this.keyValue()] > 0)
      .map((item: any) => item[this.keyValue()] || 0)
    return vals.length > 0 ? Math.max(...vals) : 1
  })

  hasData = computed(() => Object.keys(this.filteredDataGroup()).length > 0)

  // ── Paleta compartida entre dona y barras ──────────────────────────────────
  private readonly palette = [
    '#ffffff', '#ffd166', '#06d6a0', '#ff9f1c',
    '#c77dff', '#48cae4', '#ef476f', '#b5e48c',
  ]

  // ── Dona ──────────────────────────────────────────────────────────────────
  private readonly R   = 70
  private readonly C   = 2 * Math.PI * 70
  private readonly GAP = 2


  getPercent(item: any): number {
    const max = this.maxValue()
    return max === 0 ? 0 : Math.round((item[this.keyValue()] / max) * 100)
  }

  toggleMostrar() {
    const before = this.showContent()
    this.showContent.update(v => !v)
    if (before) return
    this.emitContent.emit(this.titulo())
  }

  mover(item: Dashboard) {
    this.emit.emit(item)
  }

  private groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
    return array.reduce((acc, item) => {
      const groupKey = String(item[key])
      if (!acc[groupKey]) acc[groupKey] = []
      acc[groupKey].push(item)
      return acc
    }, {} as Record<string, T[]>)
  }
}
