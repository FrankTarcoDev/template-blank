import { Component, computed, effect, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { MdGenericoComponent, ListOptionComponent, InputComponent, ToastService } from "ng-components-tsi";
import { validarVacioAndNull } from 'shared-tsi';

@Component({
  selector: 'app-md-add-edit-direccion-envio',
  imports: [MdGenericoComponent, ListOptionComponent, InputComponent],
  templateUrl: './md-add-edit-direccion-envio.component.html'
})

export class MdAddEditDireccionEnvioComponent {

  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)
  private readonly modalService = inject(NgbActiveModal)

  title = 'Datos de dirección de envío'
  wlabel = 110
  padding = 'pb-2'

  optionsList = [
    { codigo: 1, descri: 'Sucursal' },
    { codigo: 2, descri: 'Almacén' }
  ]
  almacenesList = this.sesion.getAlmacenes().filter(item => item.tipinv == 1 && item.swterc)

  sender = {
    ubigeo: null,
    codigo: null,
    direcc: null,
    id: null
  }
  codigoSelected = signal<number | null>(null)

  labelDinamic = computed(() => this.isSucursal() ? 'Sucursal' : 'Alm. de terceros')
  list = computed(() => this.isSucursal() ? this.sesion.getSucursales() : this.almacenesList)

  keyCodigo = computed(() => this.isSucursal() ? 'codsuc' : 'codalm')
  keyDescri = computed(() => this.isSucursal() ? 'sucursal' : 'descri')

  opcionSelected = signal<number>(1)
  isSucursal = computed(() => this.opcionSelected() == 1)

  constructor() {
    effect(() => {
      if (!this.isSucursal()) return
      const sucursal = this.sesion.getSucursales().find(s => s.codsuc == this.codigoSelected())
      if (!sucursal) return
      this.sender.ubigeo = sucursal.ubigeo
      this.sender.direcc = sucursal.direcc
    })
  }

  save() {
    if (!validarVacioAndNull(this.sender.ubigeo)) {
      this.toast.error('Error', 'El campo ubigeo es requerido.')
      return
    }
    this.sender.id = this.opcionSelected()
    this.sender.codigo = this.codigoSelected()
    this.modalService.close(this.sender)
  }
}
