import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, effect, inject, linkedSignal, signal } from '@angular/core';
import { ButtonComponent, CheckBoxComponent, handleErrorsApi, handleSuccessApi, InputComponent, MdGenericoComponent, NavTabsComponent, TabItemComponent, AlertConfirmationService, AlertErrorService, ToastService, handleResource, configModal } from 'ng-components-tsi';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { validateSubcentroCosto } from '@archivos/subcentro-costo/utils/validacion-form';
import { SubcentroCostoService } from '@archivos/subcentro-costo/data-access/subcentro-costo.service';
import { mapTabSubCentroCosto } from '@archivos/subcentro-costo/utils/tabs';
import { FORM_INFO_MANTENIMIENTO_SUBCENTRO_COSTO } from '@archivos/subcentro-costo/utils/configuracion';
import { SubcentroCosto } from '@archivos/subcentro-costo/models/subcentro-costo.model';
import { TabSubcentroCostoTableComponent } from '@archivos/subcentro-costo/ui/tab-subcentro-costo-table/tab-subcentro-costo-table.component';
import { MANTENIMIENTO } from 'shared-tsi';
import { getMaxLengthDocumento } from '@archivos/shared/utils/functions';
import { MdImportaClienteSunatComponent } from '@archivos/shared/features/md-importa-cliente-sunat/md-importa-cliente-sunat.component';
import { TEXTOS } from '@shared/utils/general/textos';

@Component({
  selector: 'app-md-register-subcentro-costo',
  imports: [MdGenericoComponent, ButtonComponent, InputComponent, CheckBoxComponent, NgTemplateOutlet, NavTabsComponent, TabItemComponent, TabSubcentroCostoTableComponent],
  templateUrl: './md-register-subcentro-costo.component.html'
})

export class MdRegisterSubcentroCostoComponent {

  private subcentroCostoService = inject(SubcentroCostoService)

  private readonly modalService = inject(NgbModal)
  private readonly activeModal = inject(NgbActiveModal)
  private readonly sesion = inject(SesionService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  isUpdate = computed(() => this.codcli() ? true : false)

  title = computed(() => this.isUpdate() ? `Modificar subcentro de costo "${this.sender().codcli ?? ''}-${this.sender().descri ?? ''}"` : 'Nuevo subcentro de costo')

  textAlerta = 'El código solo permite caracteres alfanuméricos, guion (-), punto (.) y slash (/).'

  padding = 'pb-2'
  wlabel = 200

  tipcli = signal<string>('')
  codcli = signal<string>('')

  identidadesList = this.sesion.getIdentidades()
  rxSubcentroCosto = handleResource(() => this.subcentroCostoService.findSubcentroByCodigo(this.tipcli(), this.codcli()), this.codcli)
  tipoList = signal<any[]>([])

  dataTab = linkedSignal(() => this.handleTab(this.isUpdate()))
  activeTab = signal<number>(1)

  sender = signal<SubcentroCosto>({})

  getMaxLengthDocumento = getMaxLengthDocumento

  inputs = FORM_INFO_MANTENIMIENTO_SUBCENTRO_COSTO

  handleTab(update: boolean) {
    if (update) return mapTabSubCentroCosto[MANTENIMIENTO.UPDATE]
    return mapTabSubCentroCosto[MANTENIMIENTO.REGISTRO]
  }

  constructor() {
    effect(() => {
      if (!this.isUpdate() && this.tipcli()) {
        this.sender.update(data => ({ ...data, tipcli: this.tipcli() }))
      }
    })
    effect(() => {
      const subcentroCosto = this.rxSubcentroCosto.value()
      if (subcentroCosto) {
        this.processData(subcentroCosto)
      }
    })
  }

  cleanDocumentoIdentidad(value: any) {
    this.sender.update(data => ({ ...data, dident: '' }))
  }

  processData(data: SubcentroCosto) {
    this.sender.set(data)
  }

  openImportar(type: string) {
    const _modalRef = this.modalService.open(MdImportaClienteSunatComponent, configModal('sm'))
    _modalRef.componentInstance.type = type
    _modalRef.result.then((data) => {
      const { ruc, razonc } = data
      const mapTident = { sunat: '06', dni: '01' }
      this.sender.update((data) => ({
        ...data,
        tident: mapTident[type],
        dident: ruc,
        descri: razonc?.substring(0, 75) ?? ''
      }))
    }, () => { })
  }

  save(close?: boolean) {
    const validate = validateSubcentroCosto(this.sender(), this.inputs, this.toast)
    if (!validate) return
    const { ...dataToSave } = this.sender()
    const fetchApi = this.isUpdate() ? this.subcentroCostoService.update(dataToSave) : this.subcentroCostoService.save(this.sender())
    const message = this.isUpdate() ? 'modificó' : 'registró'
    fetchApi.subscribe({
      next: () => {
        this.toast.success('Éxito', `Se ${message} correctamente el subcentro de costo.`)
        const result = {
          accion: this.isUpdate() ? 2 : 1, tipcli: this.sender().tipcli, codcli: this.sender().codcli
        }
        if (close) {
          this.activeModal.close(result)
        } else {
          this.rxSubcentroCosto.reload()
        }
      },
      error: (err) => { handleErrorsApi(err, this.alertErrorService) }
    })
  }

  async delete() {
    const { tipcli, codcli, descri } = this.sender()
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de eliminar el subcentro de costo
              <b>${codcli} - ${descri}</b>?`,
      showTextarea: false
    })
    if (motivo) {
      this.subcentroCostoService.delete(tipcli, codcli).subscribe({
        next: () => { handleSuccessApi(this.toast, () => this.onCancelar(true), `Se eliminó correctamente el artículo ${codcli} - ${descri}.`) },
        error: (err) => { handleErrorsApi(err, this.alertErrorService) }
      })
    }
  }

  onCancelar = async (refresh?: boolean) => {
    if (this.isUpdate()) {
      const confirm = await this.confirmClose()
      if (!confirm) return
    }
    this.activeModal.close(refresh)
  }

  async confirmClose() {
    const html = TEXTOS.closeAlert
    return this.alertConfirmationService.mostrarModalConfirmacion({ texto: html, showTextarea: false, focus: false })
  }
}
