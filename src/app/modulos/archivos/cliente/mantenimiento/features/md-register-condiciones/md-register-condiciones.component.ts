import { Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CheckBoxComponent, DobleInputComponent, MdGenericoComponent, ToastService, SwitchActivoComponent } from 'ng-components-tsi';
import { CondicionPagoService } from '@condicion-pago/data-access/condicion-pago.service';
import { validaArray, validarVacioAndNull } from 'shared-tsi';
import { CondicionPago } from '@condicion-pago/models/condicion-pago';

@Component({
  selector: 'app-md-register-condiciones',
  imports: [MdGenericoComponent, DobleInputComponent, CheckBoxComponent, SwitchActivoComponent],
  templateUrl: './md-register-condiciones.component.html'
})

export class MdRegisterCondicionesComponent {

  private condicionPagoService = inject(CondicionPagoService)

  private readonly modalService = inject(NgbActiveModal)
  private readonly toast = inject(ToastService)

  dataEdit: CondicionPago = null
  isUpdate = signal(false)
  title = computed(() => `${this.isUpdate() ? 'Modificar' : 'Nueva'} condición de pago`)

  padding = 'pb-1'
  wlabel = 100

  rxCondiciones = rxResource({ loader: () => this.condicionPagoService.findAll() })
  lstCondiciones = computed(() => this.filterItems(this.rxCondiciones.value()))

  sender: CondicionPago = {
    codpag: null,
    activo: true,
    predeterminado: false
  }
  codigosUsados: number[] = []

  ngOnInit() {
    if (this.dataEdit) {
      this.sender = { ...this.dataEdit }
    }
  }

  filterItems(lista: CondicionPago[]) {
    if (!validaArray(lista)) return []
    if (this.isUpdate()) {
      return lista.filter(item => !this.codigosUsados.includes(item.codpag) || item.codpag == this.dataEdit.codpag)
    }
    return lista.filter(item => !this.codigosUsados.includes(item.codpag))
  }

  save() {
    if (!validarVacioAndNull(this.sender.codpag)) {
      this.toast.error('Error', 'La condicion de pago es obligatoria')
      return
    }
    this.sender.codpag = Number(this.sender.codpag)
    this.sender.despag = this.getDescriPag(this.sender.codpag)
    this.modalService.close(this.sender)
  }

  getDescriPag = (codpag: number) => {
    const encontrar = this.lstCondiciones().find(item => item.codpag == codpag)
    return encontrar ? encontrar.despag : ''
  }
}