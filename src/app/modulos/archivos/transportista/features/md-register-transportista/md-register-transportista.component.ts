import { Component, computed, effect, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TransportistaService } from '@transportista/data-access/transportista.service';
import { Transportista } from '@transportista/models/transportista.model';
import { FORM_INFO_MANTENIMIENTO_TRANSPORTISTA } from '@transportista/utils/configuracion';
import { SesionService } from 'core-tsi';
import { AlertConfirmationService, AlertErrorService, ButtonComponent, CheckBoxComponent, handleErrorsApi, handleResource, handleSuccessApi, InputComponent, ListOptionComponent, MdGenericoComponent, NavTabsComponent, TabItemComponent, ToastService } from 'ng-components-tsi';
import { NgTemplateOutlet } from '@angular/common';
import { tabsMantenimientoTransportistas } from '@transportista/utils/tabs';
import { validateTransportista } from '@archivos/transportista/utils/validacion-form';
import { MODALIDAD } from '@archivos/transportista/utils/constantes-mantenimiento-transportista';
import { getMaxLengthDocumento } from '@archivos/shared/utils/functions';

@Component({
  selector: 'app-md-register-transportista',
  imports: [MdGenericoComponent, ButtonComponent, InputComponent, ListOptionComponent, CheckBoxComponent, NgTemplateOutlet, NavTabsComponent, TabItemComponent],
  templateUrl: './md-register-transportista.component.html'
})

export class MdRegisterTransportistaComponent {

  private transportistaService = inject(TransportistaService)

  private readonly activeModal = inject(NgbActiveModal)
  private readonly sesion = inject(SesionService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  isUpdate = computed(() => this.codtra() ? true : false)

  title = computed(() => this.isUpdate() ? `Modificar transportista "${this.sender().codtra ?? ''}-${this.sender().descri ?? ''}"` : 'Nuevo trasportista')

  textAlerta = 'El código solo permite caracteres alfanuméricos, guion (-), punto (.) y slash (/).'

  padding = 'pb-2'
  wlabel = 200

  codtra = signal<number>(null)

  identidadesList = this.sesion.getIdentidades()
  tiposTransportistaRadioList = [
    { codigo: 1, descri: 'Público', id: 'publico' },
    { codigo: 2, descri: 'Privado', id: 'privado' }
  ]

  rxTransportista = handleResource(() => this.transportistaService.findTransportistaByCodigo(this.codtra()), this.codtra)

  sender = signal<Transportista>({
    modalidad: 1,
    activoString: 'S'
  })

  getMaxLengthDocumento = getMaxLengthDocumento

  dataTab = tabsMantenimientoTransportistas
  activeTab = signal<number>(1)

  MODALIDAD = MODALIDAD

  inputs = FORM_INFO_MANTENIMIENTO_TRANSPORTISTA

  constructor() {
    effect(() => {
      if (!this.isUpdate() && this.codtra()) {
        this.sender.update(data => ({ ...data, codtra: this.codtra() }))
      }
    })
    effect(() => {
      const transportista = this.rxTransportista.value()
      if (transportista) {
        this.processData(transportista)
      }
    })
  }

  cleanByModalidad(value: number): void {
    if (!this.isUpdate()) {
      if (value == MODALIDAD.PUBLICO) {
        this.sender.update(data => ({ ...data, placa: '', chofer: '', chofer_apell: '', chofer_tident: '', chofer_dident: '', licencia: '' }))
      } else if (value == MODALIDAD.PRIVADO) {
        this.sender.update(data => ({ ...data, razonc: '', ruc: '' }))
      }
    }
  }

  cleanDocumentoIdentidad(value: any) {
    this.sender.update(data => ({ ...data, chofer_dident: '' }))
  }

  isRequiredByModalidad(tipo: number): boolean {
    return this.sender().modalidad == tipo && !this.sender().modificaendoc
  }

  processData(data: Transportista) {
    const senderData = {
      ...data,
      codtra: data.codtra,
      descri: data.descri,
      activoString: data.activo ? 'S' : 'N',
      defaulBoolean: data.defaul == 'S' ? true : false
    }
    this.sender.set(senderData)
  }

  save(close?: boolean) {
    const validate = validateTransportista(this.sender(), this.inputs, this.toast)
    if (!validate) return

    const baseData = { ...this.sender(), activo: this.sender().activoString == 'S', defaul: this.sender().defaulBoolean ? 'S' : 'N' }
    const { ...dataToSave } = this.isUpdate() ? { ...baseData, codtra: this.codtra() } : baseData

    this.sender.update(() => dataToSave)

    const fetchApi = this.isUpdate() ? this.transportistaService.update(this.sender()) : this.transportistaService.save(this.sender())
    const message = this.isUpdate() ? 'modificó' : 'registró'
    fetchApi.subscribe({
      next: () => {
        this.toast.success('Éxito', `Se ${message} correctamente el transportista.`)
        const result = {
          accion: this.isUpdate() ? 2 : 1, codtra: this.sender().codtra
        }
        if (close) {
          this.activeModal.close(result)
        } else {
          this.rxTransportista.reload()
        }
      },
      error: (err) => { handleErrorsApi(err, this.alertErrorService) }
    })
  }

  async delete() {
    const { codtra, descri } = this.sender()
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de eliminar el transportista
              <b>${codtra} - ${descri}</b>?`,
      showTextarea: false
    })
    if (motivo) {
      this.transportistaService.delete(codtra).subscribe({
        next: () => { handleSuccessApi(this.toast, () => this.onCancelar(true), `Se eliminó correctamente el transportista ${codtra} - ${descri}.`) },
        error: (err) => { handleErrorsApi(err, this.alertErrorService) }
      })
    }
  }

  onCancelar(refresh?: boolean) {
    this.activeModal.close(refresh)
  }
}
