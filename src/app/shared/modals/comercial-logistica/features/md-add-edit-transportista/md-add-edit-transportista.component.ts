import { Component, computed, effect, inject, signal } from '@angular/core';
import { MdGenericoComponent, ListOptionComponent, InputComponent, CheckBoxComponent, ToastService, showError } from "ng-components-tsi";
import { SesionService } from 'core-tsi';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TransportistaModal } from '../md-add-edit-transportista/models/transportista-modal';

@Component({
  selector: 'app-md-add-edit-transportista',
  imports: [MdGenericoComponent, ListOptionComponent, InputComponent, CheckBoxComponent],
  templateUrl: './md-add-edit-transportista.component.html'
})

export class MdAddEditTransportistaComponent {

  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)
  private readonly modalService = inject(NgbActiveModal)

  title = 'Datos del transportista y vehículo'
  modalidad = signal<number>(1)
  propiaUnidad = signal<boolean>(false)
  dataTransportista: TransportistaModal = {}

  identidadesList = this.sesion.getIdentidades()
  padding = 'pb-1'
  wlabel = 130

  requiredPublic = computed(() => this.modalidad() == 1)
  requiredPrivate = computed(() => this.modalidad() == 2)

  modalidadList = [
    { codigo: 1, descri: 'Público' },
    { codigo: 2, descri: 'Privado' }
  ]

  constructor() {
    effect(() => {
      if (this.propiaUnidad()) {
        this.dataTransportista = {}
      }
    })
  }

  save() {
    if (!this.validacion()) return
    this.dataTransportista.modalidad = this.modalidad()
    this.dataTransportista.indclientrans = this.propiaUnidad()
    this.modalService.close(this.dataTransportista)
  }


  private readonly validaciones = {
    1: [
      { valor: () => this.dataTransportista.destra, mensaje: 'El transportista es obligatorio.' },
      { valor: () => this.dataTransportista.ruc, mensaje: 'El RUC del transportista es obligatorio.' },
    ],
    2: [
      { valor: () => this.dataTransportista.destra, mensaje: 'El transportista es obligatorio.' },
      { valor: () => this.dataTransportista.chofer, mensaje: 'El nombre del chofer es obligatorio.' },
      { valor: () => this.dataTransportista.chofer_apell, mensaje: 'El apellido del chofer es obligatorio.' },
      { valor: () => this.dataTransportista.chofer_tident, mensaje: 'El tipo de identidad del chofer es obligatorio.' },
      { valor: () => this.dataTransportista.chofer_dident, mensaje: 'El documento de identidad del chofer es obligatorio.' },
      { valor: () => this.dataTransportista.licenc, mensaje: 'La licencia de conducir del chofer es obligatoria.' },
    ]
  };

  validacion() {
    if (this.propiaUnidad()) return true
    const reglas = this.validaciones[this.modalidad()] || [];
    for (const regla of reglas) {
      if (!regla.valor()) return showError(this.toast, regla.mensaje);
    }
    return true
  }
}
