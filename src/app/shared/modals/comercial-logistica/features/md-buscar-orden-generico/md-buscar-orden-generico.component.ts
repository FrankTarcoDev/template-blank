import { Component, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { InputComponent, MdGenericoComponent } from 'ng-components-tsi';
import { allStatus, fechaActual } from 'shared-tsi';

@Component({
  selector: 'app-md-buscar-orden-generico',
  imports: [MdGenericoComponent, InputComponent],
  templateUrl: './md-buscar-orden-generico.component.html'
})

export class MdBuscarOrdenGenericoComponent {

  private readonly modalService = inject(NgbActiveModal)

  title = signal<string>('Orden de Cotización')
  isDetalle = signal<boolean>(false)

  wlabel = 100

  sender = {
    fecha: fechaActual,
    numero: '',
    contacto: ''
  }

  invalidInput = {
    fecha: false,
    numero: false,
    contacto: false
  }

  validate(): boolean {
    const { fecha, numero } = this.sender
    allStatus(this.invalidInput, false)
    if (!fecha) {
      this.invalidInput.fecha = true
      return false
    }
    if (!numero) {
      this.invalidInput.numero = true
      return false
    }
    return true
  }

  save() {
    const valido = this.validate()
    if (!valido) return
    this.modalService.close(this.sender)
  }
}
