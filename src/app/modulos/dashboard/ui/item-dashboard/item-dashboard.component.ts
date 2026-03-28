import { NgClass } from '@angular/common';
import { Component, computed, input, output, signal } from '@angular/core';
import { Dashboard } from '@dashboard/models/dashboard.model';

// export interface DashboardItem {
//   link?:string,
//   title?:string,
//   tipo?:number
// }

@Component({
  selector: 'app-item-dashboard',
  imports: [NgClass],
  templateUrl: './item-dashboard.component.html',
  styleUrl: './item-dashboard.component.scss'
})
export class ItemDashboardComponent {

  data = input<any[]>([])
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

  // isAnimation = computed(()=> this.data().length < 1)

  toggleMostrar() {
    const before = this.showContent()
    this.showContent.update(value => !value)
    if(before) return
    this.emitContent.emit(this.titulo())
  }

  mover(item:Dashboard){
    this.emit.emit(item)
  }

}
