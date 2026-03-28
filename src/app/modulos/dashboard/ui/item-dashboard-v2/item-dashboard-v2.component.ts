import { NgClass } from '@angular/common';
import { Component, computed, input, output, signal } from '@angular/core';
import { Dashboard, ViewMode } from '@dashboard/models/dashboard.model';
import { DashboardChartDonutComponent } from '@dashboard/ui/dashboard-chart-donut/dashboard-chart-donut.component';
import { DashboardChartBarsVComponent } from "../dashboard-chart-bars-v/dashboard-chart-bars-v.component";

@Component({
  selector: 'app-item-dashboard-v2',
  imports: [NgClass,DashboardChartDonutComponent, DashboardChartBarsVComponent],
  templateUrl: './item-dashboard-v2.component.html',
  styleUrl: './item-dashboard-v2.component.scss'
})
export class ItemDashboardV2Component {

  data          = input<any[]>([])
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

  filteredData = computed(() =>
    this.data().filter(item => item[this.keyValue()] > 0)
  )

  totalItems = computed(() =>
    this.filteredData().reduce((sum, item) => sum + (item[this.keyValue()] || 0), 0)
  )

  maxValue = computed(() => {
    const vals = this.filteredData().map(item => item[this.keyValue()] || 0)
    return vals.length > 0 ? Math.max(...vals) : 1
  })

  // ── Paleta compartida entre dona y barras ──────────────────────────────────
  readonly palette = [
    '#ffffff', '#48dae4', '#06d6a0', '#ff9f1c',
    '#c77dff', '#fff06d', '#ef476f', '#b5e48c',
  ]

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
}
