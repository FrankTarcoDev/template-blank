import { Component, computed, input, output, signal } from '@angular/core';
// import { DashboardItem } from '../item-dashboard/item-dashboard.component';
import { KeyValuePipe, NgClass } from '@angular/common';
import { Dashboard } from '@dashboard/models/dashboard.model';

@Component({
  selector: 'app-item-dashboard-multiple',
  imports: [NgClass, KeyValuePipe],
  templateUrl: './item-dashboard-multiple.component.html',
  styleUrl: './item-dashboard-multiple.component.scss'
})
export class ItemDashboardMultipleComponent {

  data = input<Dashboard[]>([])

  titulo = input<string>('')
  textClass = input<string>('text-white')
  colorClass = input<string>('')
  keyValue = input<string>('value')
  keyDescri = input<string>('descri')
  complemento = input<string>('')
  isDesplegable = input<boolean>(false)
  showContent = signal<boolean>(false)

  emit = output<Dashboard>()
  emitContent = output<string>()

  isLoading = input<boolean>(false)

  dataGroup = computed(() => this.groupBy<any>(this.data(), 'GROUP'))

  toggleMostrar() {
    const before = this.showContent()
    this.showContent.update(value => !value)
    if (before) return
    this.emitContent.emit(this.titulo())
  }

  mover(item:Dashboard) {
    this.emit.emit(item)
  }

  private groupBy<T>(
    array: T[],
    key: keyof T
  ): Record<string, T[]> {

    return array.reduce((acc, item) => {
      const groupKey = String(item[key])
      if (!acc[groupKey]) {
        acc[groupKey] = []
      }
      acc[groupKey].push(item)
      return acc
    }, {} as Record<string, T[]>)
  }

}
