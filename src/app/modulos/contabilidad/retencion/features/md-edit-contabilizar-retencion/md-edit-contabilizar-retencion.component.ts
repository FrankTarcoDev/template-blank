import { Component, computed, effect, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { AlertErrorService, handleErrorsApi, MdGenericoComponent, InputComponent, ButtonComponent, AlertConfirmationService, ToastService } from "ng-components-tsi";
import { MdEditContabilizarRetencionFacade } from './facade/md-edit-contabilizar-retencion.facade';
import { MdEditContabilizarRetencionStore } from './store/md-edit-contabilizar-retencion.store';
import { UiInfoRegComprasComponent } from "@contabilidad/registro-compras/ui/ui-info-reg-compras/ui-info-reg-compras.component";
import { HeaderRetencionComponent } from "@contabilidad/retencion/ui/header-retencion/header-retencion.component";
import { RegisterRetencionResourcesStore } from '../register-retencion/store/register-retencion-resources.store';
import { MANTENIMIENTO, validaArray } from 'shared-tsi';
import { UiRowRegistroComprasSireComponent } from "@contabilidad/registro-compras/ui/ui-row-registro-compras-sire/ui-row-registro-compras-sire.component";
import { RetencionDetalle } from '@contabilidad/retencion/models/retencion-request';
import { ModalsContabilidadService } from '@contabilidad/modals/data-access/modals-contabilidad.service';
import { ConfigHelpRegistroCompras, HELPCOMPRAS } from '@contabilidad/registro-compras/features/md-help-registro-compras/md-help-registro-compras.component';
import { RegistroComprasRetencion } from '@contabilidad/registro-compras/models/registro-compras-response';
import { DecimalPipe } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-md-edit-contabilizar-retencion',
  imports: [MdGenericoComponent, UiInfoRegComprasComponent, InputComponent, HeaderRetencionComponent, ButtonComponent, UiRowRegistroComprasSireComponent, DecimalPipe],
  templateUrl: './md-edit-contabilizar-retencion.component.html',
  styles: ``,
  providers: [MdEditContabilizarRetencionStore, MdEditContabilizarRetencionFacade, RegisterRetencionResourcesStore]
})
export class MdEditContabilizarRetencionComponent {

  readonly facade = inject(MdEditContabilizarRetencionFacade)
  readonly store = inject(MdEditContabilizarRetencionStore)
  readonly resourcesStore = inject(RegisterRetencionResourcesStore)
  private readonly alertError = inject(AlertErrorService)
  private readonly alertConfirm = inject(AlertConfirmationService)
  private readonly toast = inject(ToastService)
  private readonly modalService = inject(NgbActiveModal)
  private modals = inject(ModalsContabilidadService)


  title = 'Modificar Documento'
  numint = signal<number>(null)
  wlabel = 130
  padding = 'pb-2'
  mode = signal<number>(MANTENIMIENTO.UPDATE)
  usecaseUpdate = computed(() => this.mode() == MANTENIMIENTO.UPDATE )

  inputPago = viewChild<TemplateRef<any>>('inputPago')

  constructor() {
    effect(() => {
      if (this.resourcesStore.resourcesLoaded() && this.numint()) {
        this.getData(this.numint())
      }
    })

    effect(() => {
      if (this.inputPago()) {
        this.facade.setTemplate(this.inputPago())
      }
    })
  }

  async getData(numint: number) {
    const response = await this.facade.getData(numint)
    if (!response.ok) handleErrorsApi(response.error, this.alertError)
  }

  blurFemisi = () => this.facade.blurFemisi()

  async deleteApi(row: RetencionDetalle) {
    const confirm = await this.alertConfirm.mostrarModalConfirmacion({ showTextarea: false, texto: '¿Está seguro de eliminar el item del detalle?' })
    if (!confirm) return
    const response = await this.facade.removeItem(this.numint(), row.item)
    if (!response.ok) handleErrorsApi(response.error, this.alertError)
  }

  async openModal() {
    const { codigo, femisi } = this.store.header()
    const config: ConfigHelpRegistroCompras = { usecase: HELPCOMPRAS.RETENCION, codpro: codigo, fecha: femisi, list: this.store.detail() }
    const modal = await this.modals.openModalHelpRegistroCompras<RegistroComprasRetencion[]>(config)
    if (!modal) return
    this.resolver(modal)
  }

  async resolver(data: RegistroComprasRetencion[]) {
    if(!validaArray(data)) return
    const response = await this.facade.listResolver(data)
    if(!response.ok) handleErrorsApi(response.error, this.alertError)
    else this.toast.success('Exito', 'Los documentos se han vinculado correctamente')
  }

  blurPago = async() => {
    const response = await this.facade.blurPago()
    if(!response.ok) handleErrorsApi(response.error, this.alertError)
    else this.toast.success('Éxito', 'El pago de retención se han actualizado correctamente')
  }

  async save() {
    const response = await this.facade.save()
    if(!response.ok) handleErrorsApi(response.error, this.alertError)
    else {
      this.toast.success('Éxito', 'El documento de retención se ha guardado correctamente')
      this.modalService.close(true)
    }
  }

  contabilizar = () => this.modalService.close(true);
}
