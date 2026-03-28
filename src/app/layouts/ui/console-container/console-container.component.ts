import { JsonPipe } from '@angular/common';
import { Component, inject, input, signal } from '@angular/core';
import { ToastService } from 'ng-components-tsi';

@Component({
  selector: 'app-console-container',
  imports: [JsonPipe],
  templateUrl: './console-container.component.html',
  styleUrl: './console-container.component.scss'
})
export class ConsoleContainerComponent {

  private readonly toast = inject(ToastService)

  expanded = signal<boolean>(false)
  
  body = input<any>()

  toggleExpand() {
    this.expanded.update(value => !value)
  }

  copy(data: any) {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2)).then(() => {
      this.toast.success('Éxito', 'Body copiado al portapapeles')
    }).catch(_err => {
      this.toast.error('Error', 'Error al copiar Body.')
    })
  }

}
