import { Component, inject, input, model, output } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DatePipe } from '@angular/common';
import { GuiaInternaServiciosDespachoResponse } from '../../models/guia-interna-servicios-despacho-response.model';
import { AlertConfirmationService, AlertErrorService, configModal, DropdownMenuComponent, handleErrorsApi, handleSuccessApi, TABLE_EVENTS, TableData, TableUltimateComponent, ToastService } from 'ng-components-tsi';
import { DocumentosAdjuntosActionService } from '../../../../../shared/data-access/documentos-adjuntos-action.service';
import { ImpresionesLogisticaService } from '../../../shared/data-access/impresiones-logistica.service';
import { GuiaInternaServiciosDespachoManagerService } from '../../data-access/guia-interna-servicios-despacho-manager.service';
import { MdBuscarEtiquetasComponent } from '../md-buscar-etiquetas/md-buscar-etiquetas.component';
import { GuiaInternaServiciosDespachoFunciones, opcionesGuiaInternaServiciosDespacho } from '../../helper/crear-opciones-menu-list';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';

@Component({
  selector: 'app-data-guia-interna-servicios-despacho',
  imports: [TableUltimateComponent, DropdownMenuComponent],
  template: `
    <div>
      <app-table-ultimate [columns]="tableHeader()" [rows]="dataList()" [(selectedRow)]="selectedRow"
          [titleTabla]="titleTabla()" [withDetails]="!isModal()"  [withFiltro]="true" [identifier]="['numint']"
          [altoContainer]="altoContainer()" (rowEvent)="rowEvent($event)">
          @if(!isModal()){
          <ng-template #customActions let-row>
              <app-dropdown-menu [options]="opcionesDropdown(row)" />
          </ng-template>
          }
      </app-table-ultimate>
    </div>
  `
})

export class DataGuiaInternaServiciosDespachoComponent {

  private guiaInternaServiciosDespachoManagerService = inject(GuiaInternaServiciosDespachoManagerService)
  private modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private adjuntoService = inject(DocumentosAdjuntosActionService)

  private readonly modalService = inject(NgbModal)
  private readonly impresionesLogisticaService = inject(ImpresionesLogisticaService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)
  private readonly datePipe = inject(DatePipe)

  dataList = input<GuiaInternaServiciosDespachoResponse[]>([])
  tableHeader = input<TableData[]>([])

  selectedRow = model<any>(null)
  titleTabla = input<string>('')
  tipdoc = input<number>(null)
  altoContainer = input<number>(250)

  emitRefresh = output<void>()
  emitModal = output<void>()

  isModal = input<boolean>(false)
  isGuiaInternaServicios = input<boolean>(false)
  isGuiaDespacho = input<boolean>(false)

  opcionesDropdown = (row: GuiaInternaServiciosDespachoResponse) => {
    const funciones: GuiaInternaServiciosDespachoFunciones = {
      imprimir: (r) => this.printPDF(r.numint),
      imprimirEtiquetas: (r) => this.printEtiquetasPDF(r.numint),
      anular: (r) => this.anular(r),
      aprobar: (r) => this.aprobar(r),
      enviarCorreo: (r) => this.enviarCorreo(r),
      enviarKardex: (r) => this.enviarKardex(r),
      manualCostos: (r) => this.openActualizacionManualCostos(r),
      trazabilidad: (r) => this.modalsComercialLogisticaService.openTrazabilidad(r.numint),
      detalleDocumento: (r) => this.modalsComercialLogisticaService.openDetalleDocumento(r.numint),
      documentosAdjuntos: (r) => this.adjuntoService.openAdjuntosCab(this.tipdoc(), r.numint, () => this.emitRefresh.emit())
    }
    return opcionesGuiaInternaServiciosDespacho(row, funciones, this.isGuiaInternaServicios())
  }

  eventHandlers = {
    [TABLE_EVENTS.CLICK]: (data) => {
      if (this.isModal()) {
        this.emitModal.emit()
        return
      }
    },
    [TABLE_EVENTS.DOUBLE_CLICK]: (data) => {
      if (this.isModal()) return
      this.printPDF(data.numint)
    },
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers[usecase]
    handler?.(data)
  }

  printPDF(numint: number) {
    this.isGuiaInternaServicios()
      ? this.impresionesLogisticaService.printGuiaInternaServiciosPDF(numint)
      : this.isGuiaDespacho()
        ? this.impresionesLogisticaService.printGuiaInternaDespachoPDF(numint)
        : this.impresionesLogisticaService.printGuiaInternaPDF(1, numint)
  }

  printEtiquetasPDF(numint: number) {
    const _modalRef = this.modalService.open(MdBuscarEtiquetasComponent, configModal('md'))
    _modalRef.componentInstance.numint.set(numint)
  }

  async anular(row: GuiaInternaServiciosDespachoResponse) {
    const tipo = this.isGuiaInternaServicios() ? 'guía interna por servicios' : this.isGuiaDespacho() ? 'guía despacho' : 'guía interna'
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `Se anulará la ${tipo} <b>${row.serie} - ${row.numero}</b>
            Cliente: ${row.razonsocial}
            Fecha: ${this.datePipe.transform(row.femisi, 'dd/MM/yyyy')}`,
      showTextarea: this.isGuiaDespacho()
    })
    if (!motivo) return
    const service$ = this.isGuiaInternaServicios()
      ? this.guiaInternaServiciosDespachoManagerService.anularGuiaInternaServicios(row.numint)
      : this.isGuiaDespacho()
        ? this.guiaInternaServiciosDespachoManagerService.anularGuiaDespacho(row.numint, motivo)
        : this.guiaInternaServiciosDespachoManagerService.anularGuiaInterna(row.numint)
    service$.subscribe({
      next: () => handleSuccessApi(this.toast, () => this.emitRefresh.emit(), 'anuló'),
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  async aprobar(row: GuiaInternaServiciosDespachoResponse) {
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Deseas aprobar la guía interna por servicio <b>${row.serie} - ${row.numero}</b>
              del proveedor <b>${row.codcli} - ${row.razonsocial}</b>?`,
      confirmar: 'Sí',
      extra: 'Sí, enviar <i class="fas fa-envelope"></i>',
      cancelar: 'No',
      showTextarea: false,
      mostrarExtra: true
    })
    if (!motivo) return
    this.guiaInternaServiciosDespachoManagerService.enviarKardexGuiaInternaServicios(row.numint, false).subscribe({
      next: () => {
        handleSuccessApi(this.toast, () => this.emitRefresh.emit(), 'envió al kardex')
        if (motivo == 'extra') this.enviarCorreo(row, true)
      },
      error: (err) => { handleErrorsApi(err, this.alertErrorService) }
    })
  }

  async enviarCorreo(row: GuiaInternaServiciosDespachoResponse, direct: boolean = false) {
    if (!direct) {
      const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
        texto: `¿Estás seguro de enviar el correo de la guía
                <b>${row.serie} - ${row.numero}</b>?`,
        showTextarea: false
      })
      if (!motivo) return
    }
    const numintArray = Array.isArray(row.numint) ? row.numint : [row.numint]
    const sender = { numints: numintArray, tipdoc: 122 }
    this.guiaInternaServiciosDespachoManagerService.enviarCorreoGuiaInternaServicios(sender).subscribe({
      next: () => { handleSuccessApi(this.toast, () => this.emitRefresh.emit(), 'envió el correo') },
      error: (err) => { handleErrorsApi(err, this.alertErrorService) }
    })
  }

  async enviarKardex(row: GuiaInternaServiciosDespachoResponse) {
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de enviar al kardex la guía <b>${row.serie}-${row.numero}</b>?`,
      showTextarea: false
    })
    if (!motivo) return
    if (this.isGuiaInternaServicios()) return
    const service$ = this.isGuiaDespacho()
      ? this.guiaInternaServiciosDespachoManagerService.enviarKardexGuiaDespacho(row.numint)
      : this.guiaInternaServiciosDespachoManagerService.enviarKardexGuiaInterna(row.numint)
    service$.subscribe({
      next: () => handleSuccessApi(this.toast, () => this.emitRefresh.emit(), 'envió al kardex'),
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  async openActualizacionManualCostos(row: GuiaInternaServiciosDespachoResponse) {
    const { MdActualizacionManualCostosComponent } = await import('../../../shared/features/md-actualizacion-manual-costos/md-actualizacion-manual-costos.component')
    const _modalRef = this.modalService.open(MdActualizacionManualCostosComponent, configModal('xl'))
    _modalRef.componentInstance.sender.set(row)
  }
}