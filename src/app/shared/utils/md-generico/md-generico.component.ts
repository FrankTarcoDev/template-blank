import { Component, computed, contentChild, effect, inject, input, model, output, signal, TemplateRef } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { ButtonComponent } from '../general/button/button.component';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-md-generico',
  imports: [NgClass, NgTemplateOutlet, HeaderComponent, ButtonComponent],
  templateUrl: './md-generico.component.html',
  styleUrl: './md-generico.component.scss'
})

export class MdGenericoComponent {

  private modalService = inject(NgbActiveModal, { optional: true })

  title = input<string>('')
  continuar = output<void>()
  continuar2 = output<void>()
  cerrar = output<void>()

  scrollable = input<boolean>(true)

  type = input<'1' | '2' | '3' | '4' | '5' | '6' | '7' | 'APROB'>('1')

  content = contentChild<TemplateRef<any>>('body')
  footer = contentChild<TemplateRef<any>>('footer')

  showAlerta = input<boolean>(false)
  textAlerta = input<string>('La consulta muestra los 100 primeros registros.')
  sizeTitle = input<'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'>('8')

  showFiltro = input<boolean>(false)
  withFiltro = model(true)
  dataFiltro = input<boolean>(false)

  emitirFiltro = output<void>()
  isModal = input<boolean>(true)

  acceptDisabled = input<boolean>(false)
  validaCierre = input<boolean>(false)

  showFooter = computed(() => {
    const type = this.type()
    if (type == 'APROB') return false
    if (type == '5') return false
    return true
  })

  cerrarModal() {
    if (this.validaCierre()) {
      this.cerrar.emit()
      return
    }
    this.modalService.dismiss()
  }
}
