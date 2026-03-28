import { CommonModule } from '@angular/common';
import { Component, input, output, model } from '@angular/core';
import { AlertaComponent, ButtonComponent, FilterToggleComponent } from 'ng-components-tsi';

@Component({
  selector: 'app-header',
  imports: [CommonModule, ButtonComponent, AlertaComponent, FilterToggleComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})

export class HeaderComponent {

  title = input<string>('')
  tamanio = input<string>('7')

  showFiltro = input<boolean>(true)
  withFiltro = model<boolean>(true)

  hasData = input<boolean>(false)

  isModal = input<boolean>(false)
  cerrarModal = output<void>()

  showAlerta = input<boolean>(false)
  textAlerta = input<string>('La consulta muestra los 100 primeros registros.')
  validateSalto = input<boolean>(false)

  toggleFiltro() {
    if (this.hasData()) {
      this.withFiltro.update(value => !value)
    }
  }

  cerrar() {
    this.cerrarModal.emit()
  }
}