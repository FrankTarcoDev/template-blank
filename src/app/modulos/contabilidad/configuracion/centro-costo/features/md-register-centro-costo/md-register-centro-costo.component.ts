import { Component, computed, inject, signal } from '@angular/core';
import { MdGenericoComponent, SwitchActivoComponent, CheckBoxComponent, InputComponent, getInputsObligatorios, validarObligatorio, ToastService, showError, handleErrorsApi, AlertErrorService, DobleInputComponent } from "ng-components-tsi";
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { FORM_INFO_MANTENIMIENTO_CCOSTO_INPUTS } from '../../utils/configuracion';
import { CentroCostoRequest } from '../../models/centro-costo-response.model';
import { CentroCostoService } from '../../data-access/centro-costo.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-md-register-centro-costo',
  imports: [MdGenericoComponent, DobleInputBuscarComponent, SwitchActivoComponent, CheckBoxComponent, InputComponent, DobleInputComponent],
  templateUrl: './md-register-centro-costo.component.html'
})

export class MdRegisterCentroCostoComponent {

  readonly centroCostoService = inject(CentroCostoService)

  private readonly modalService = inject(NgbActiveModal)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  isUpdate = signal(false)

  title = computed(() => this.isUpdate() ? `Modificar centro de costo` : `Nuevo centro de costo`)
  type = computed(() => this.isUpdate() ? '6' : '2')

  wlabel = 180
  padding = 'pb-2'

  sender: CentroCostoRequest = { swacti: 'S' }

  form = FORM_INFO_MANTENIMIENTO_CCOSTO_INPUTS

  changeDestino = (bool: boolean) => {
    if (bool) return
    this.sender.destin = ''
    this.sender.desdestin = ''
    this.sender.disabledDestin = false
  }

  save() {
    if (!this.validate()) return
    const sendData: CentroCostoRequest = { ...this.sender, destino: this.sender.boolDestino ? 'S' : 'N', succcosto: this.sender.boolSubccosto ? 'S' : 'N' }
    const api = this.isUpdate() ? this.centroCostoService.update(sendData) : this.centroCostoService.save(sendData)
    const action = this.isUpdate() ? 'modificó' : 'guardó'
    api.subscribe({
      next: () => {
        this.toast.success('Éxito', `Se ${action} correctamente el centro de costo.`)
        this.modalService.close(true)
      },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  validate() {
    const { disabledCodigo, disabledDestin, destino } = this.sender
    const dataRequired = Object.values(this.form).filter((item: any) => item.required)
    if (!disabledCodigo) return showError(this.toast, 'El campo código es obligatorio.')
    if (!validarObligatorio(this.sender, dataRequired, this.toast)) return false
    if (destino && !disabledDestin) return showError(this.toast, 'El campo destino es obligatorio.')
    return true
  }
}