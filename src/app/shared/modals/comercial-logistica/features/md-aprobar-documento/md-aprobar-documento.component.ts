import { Component, computed, inject, output, signal, TemplateRef, viewChild } from '@angular/core';
import { OrdenPedidoManagerService } from '@comercial/orden-pedido/data-access/orden-pedido-manager.service';
import { OrdenPedidoResponse } from '@comercial/orden-pedido/models/orden-pedido-response.model';
import { buildSenderOrdenPedido, ORDEN_PEDIDO_FIELDS_CONFIG } from '@comercial/orden-pedido/utils/build-sender-approve';
import { DocumentosAdjuntosActionService } from '@shared/data-access/documentos-adjuntos-action.service';
import { ImpresionesComercialLogisticaService } from '@shared/modulos/comercial-logistica/data-access/impresiones-comercial-logistica.service';
import { ClaseAprobacion } from '@shared/modulos/comercial-logistica/models/clases-aprobacion';
import { SenderApprove } from '@shared/modulos/comercial-logistica/models/sender-approve';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { OrdenCompraManagerService } from 'modulos/logistica/orden-compra/data-access/orden-compra-manager.service';
import { OrdenCompraResponse } from 'modulos/logistica/orden-compra/models/orden-compra-response.model';
import { buildSenderOrdenCompra, ORDEN_COMPRA_FIELDS_CONFIG } from 'modulos/logistica/orden-compra/utils/build-sender-approve';
import { AlertConfirmationService, AlertErrorService, ButtonComponent, handleErrorsApi, InputComponent, MdGenericoComponent, TableUltimateComponent, ToastService } from 'ng-components-tsi';
import { firstValueFrom, switchMap } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-md-aprobar-documento',
  imports: [FormsModule, CommonModule, MdGenericoComponent, ButtonComponent, InputComponent, TableUltimateComponent],
  templateUrl: './md-aprobar-documento.component.html',
})

export class MdAprobarDocumentoComponent {

  private ordenPedidoManagerService = inject(OrdenPedidoManagerService)
  private ordenCompraManagerService = inject(OrdenCompraManagerService)

  private readonly adjuntoService = inject(DocumentosAdjuntosActionService)
  private readonly impresionesComercialLogisticaService = inject(ImpresionesComercialLogisticaService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  wlabel = 150
  padding = 'pb-1'

  clasesList = signal<ClaseAprobacion[]>([])
  hasClases = computed(() => this.clasesList().length > 0)

  dataTable: any[] = []

  rowSelected = signal<OrdenPedidoResponse | OrdenCompraResponse>(null)

  typeDocumento = signal<TIPO_DOCUMENTO>(null)
  isOrdenCompra = computed(() => this.typeDocumento() == TIPO_DOCUMENTO.ORDEN_COMPRA)

  sender = computed<SenderApprove>(() => {
    const row = this.rowSelected()
    return this.isOrdenCompra() ? buildSenderOrdenCompra(row as OrdenCompraResponse) : buildSenderOrdenPedido(row as OrdenPedidoResponse)
  })

  configInputs = computed(() => { return this.isOrdenCompra() ? ORDEN_COMPRA_FIELDS_CONFIG : ORDEN_PEDIDO_FIELDS_CONFIG })

  typeIdentify = computed(() => {
    const { serie, numero, numint } = this.sender()
    return serie && numero
      ? { value: `${serie}-${numero}`, label: 'Serie-Número' }
      : { value: numint, label: 'Numint' }
  })

  emitirCerrar = output<void>()
  emitirUpload = output<void>()

  comentarioTpl = viewChild<TemplateRef<any>>('comentarioTpl')
  accionTpl = viewChild<TemplateRef<any>>('accionTpl')
  estadoTpl = viewChild<TemplateRef<any>>('estadoTpl')
  fechaTpl = viewChild<TemplateRef<any>>('fechaTpl')

  ngOnInit() {
    this.findClasesAprobacion()
  }

  printDocument() { this.impresionesComercialLogisticaService.printPorTipoDocumentoComercialLogisticaPDF(this.typeDocumento(), this.sender().numint) }

  documentosAdjuntos() { this.adjuntoService.openAdjuntosCab(this.typeDocumento(), this.sender().numint, null) }

  async findClasesAprobacion(withRes: boolean = false): Promise<ClaseAprobacion[] | null> {
    if (!this.isOrdenCompra()) return null
    try {
      const res = await firstValueFrom(this.ordenCompraManagerService.findClasesAprobacion(this.sender().numint))
      this.clasesList.set(res)
      this.updateTableClases()
      return withRes ? res : null
    } catch (err) {
      return null
    }
  }

  updateTableClases() {
    this.dataTable = [
      { caption: 'Encargado', fieldname: 'desclase', width: 160 },
      { caption: 'Comentario', fieldname: 'observ', width: 300, template: this.comentarioTpl() },
      { caption: 'Acción', fieldname: 'accion', width: 220, template: this.accionTpl() },
      { caption: 'Estado', fieldname: 'dessituac', width: 120, template: this.estadoTpl() },
      { caption: 'Realizado por', fieldname: 'nomuactua', width: 160 },
      { caption: 'Fecha', fieldname: 'factua', width: 140, template: this.fechaTpl() }
    ]
  }

  async aprobar(direct: boolean = false) {
    if (!direct) {
      const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({ texto: `¿Está seguro de aprobar el documento?`, showTextarea: false })
      if (!motivo) return
    }
    const { numint, comentario, observacion, fproyec } = this.sender()
    const sender = {
      numint: numint,
      comentario: comentario,
      observacion: observacion,
      fproyec: fproyec,
      situacda: 'B'
    }
    const action = this.isOrdenCompra() ? this.ordenCompraManagerService.aprobar(numint) : this.ordenPedidoManagerService.aprobar(sender)
    action.subscribe({
      next: () => { this.toast.success('Éxito', 'Se aprobó correctamente.'), this.emitirCerrar.emit() },
      error: (err) => { handleErrorsApi(err, this.alertErrorService) }
    })
  }

  async anularDesaprobar(direct: boolean = false) {
    const { serie, numero, femisi, razonsocial, numint, observacion, fproyec } = this.sender()
    const typeIdentify = (serie && numero) ? `${serie} - ${numero}` : `${numint}`
    const typeDoc = this.isOrdenCompra() ? 'orden de compra' : 'orden de pedido'
    const msg = `Se desaprobará y anulará la ${typeDoc}: ${typeIdentify}
                 Cliente: ${razonsocial}
                 Fecha: ${femisi}`
    let motivo: string = null
    if (!direct) {
      motivo = await this.alertConfirmationService.mostrarModalConfirmacion({ texto: msg, showTextarea: true })
      if (!motivo) return
    }
    const sender = {
      numint,
      comentario: motivo,
      observacion,
      fproyec,
      situacda: 'J'
    }
    const action1$ = this.isOrdenCompra() ? this.ordenCompraManagerService.desaprobar(numint) : this.ordenPedidoManagerService.aprobar(sender)
    action1$.pipe(
      switchMap(() => this.isOrdenCompra() ? this.ordenCompraManagerService.anular(numint, motivo) : this.ordenPedidoManagerService.anular(numint, motivo))
    ).subscribe({
      next: () => { this.toast.success('Éxito', 'Se desaprobó y anuló correctamente.'), this.emitirCerrar.emit() },
      error: (err) => { handleErrorsApi(err, this.alertErrorService) }
    })
  }

  getIndex(row: ClaseAprobacion): number { return this.clasesList().findIndex(r => r.clase == row.clase) }

  canActionLevel = (index: number, item: ClaseAprobacion) => {
    if (item.situac != 'A') return false
    if (index == 0) return true
    return this.clasesList()[index - 1]?.situac == 'B'
  }

  async approveLevel(item: ClaseAprobacion, situac: 'B' | 'J') {
    const statusRow = situac == 'B' ? 'aprobar' : 'desaprobar'
    if (situac == 'J' && !item.observ?.trim()) {
      this.toast.warning('Advertencia', 'Debe ingresar un comentario')
      return
    }
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `<b>Encargo de ${item.desclase}</b>
              ¿Está seguro de ${statusRow} la orden de compra
              ${this.typeIdentify().value}?`,
      showTextarea: false
    })
    if (!motivo) return
    const payload = { ...item, situac }
    this.ordenCompraManagerService.updateClaseAprobacion(payload).subscribe({
      next: async () => {
        if (situac == 'J') { this.anularDesaprobar(true); return }
        const res = await this.findClasesAprobacion(true)
        if (res.every(c => c.situac == 'B')) { this.aprobar(true) }
      },
      error: err => handleErrorsApi(err, this.alertErrorService)
    })
  }
}