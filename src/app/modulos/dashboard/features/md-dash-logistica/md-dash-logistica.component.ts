import { Component, computed, inject, signal } from '@angular/core';
import { CellRendered, handleEmptyResult, MdGenericoComponent, showError, TableUltimateComponent, ToastService, validaMes, validaPeriodoSimple, DropdownOption, DropdownMenuComponent, configModal, TABLE_EVENTS, AlertConfirmationService, handleSuccessApi, handleErrorsApi, AlertErrorService } from "ng-components-tsi";
import { DataHeaderDetalleDashboard, HeaderDetalleDashboardComponent } from "@dashboard/ui/header-detalle-dashboard/header-detalle-dashboard.component";
import { DashboardDetalleService } from '@dashboard/data-access/dashboard-detalle.service';
import { datatableDashLogistica } from '@dashboard/utils/datatable';
import { renderEstadoText } from '@shared/utils/general/render-table';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { DocumentosAdjuntosActionService } from '@shared/data-access/documentos-adjuntos-action.service';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { DashLogisticaResponse } from '@dashboard/models/dash-logistica-response';
import { PERMISOS } from 'shared-tsi';
import { ImpresionesLogisticaService } from 'modulos/logistica/shared/data-access/impresiones-logistica.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MdBuscarEtiquetasComponent } from 'modulos/logistica/guia-interna-servicios-despacho/features/md-buscar-etiquetas/md-buscar-etiquetas.component';
import { SITUACIONES_GUIAS } from 'modulos/logistica/guia-interna-servicios-despacho/helper/crear-opciones-menu-list';
import { OrdenCompraManagerService } from 'modulos/logistica/orden-compra/data-access/orden-compra-manager.service';
import { RequerimientoCompraManagerService } from 'modulos/logistica/requerimiento-compra/data-access/requerimiento-compra-manager.service';

export const CONSTANTES_DASH_LOGISTICA = {
  'GI_SIN_NC': {
    key: 'guiainterna_compra',
    value: 1
  },
  'GI_SIN_PROVISION': {
    key: 'guiainterna_devolucion',
    value: 2
  },
  'GI_SIN_LIQUIDAR': {
    key: 'guiainterna_importacion',
    value: 3
  },
  'RC_POR_VISAR': {
    key: 'Req.Com.emit_pend.visa',
    value: 4
  },
  'RC_POR_ATENDER': {
    key: 'Req.Com.visa_sin.Ord.com',
    value: 5
  },
  'OC_POR_VISAR': {
    key: 'orden_compra_emitida_pendiente_visar',
    value: 6
  },
  'OC_POR_APROBAR': {
    key: 'Ord.Com.visa_pend.aprob',
    value: 7
  },
  'OC_POR_PAGAR': {
    key: 'Ord.Com_pend.antic.pag',
    value: 8
  },
  'OC_SIN_REGISTRAR_COMPRAS': {
    key: 'Ord.Com.aprob_pend.conta',
    value: 9
  },
} as const

export const GUIAS = [
  CONSTANTES_DASH_LOGISTICA.GI_SIN_NC.key,
  CONSTANTES_DASH_LOGISTICA.GI_SIN_PROVISION.key,
  CONSTANTES_DASH_LOGISTICA.GI_SIN_LIQUIDAR.key
] as string[]

@Component({
  selector: 'app-md-dash-logistica',
  imports: [MdGenericoComponent, HeaderDetalleDashboardComponent, TableUltimateComponent, DropdownMenuComponent],
  templateUrl: './md-dash-logistica.component.html'
})

export class MdDashLogisticaComponent {

  private dashboardDetalleService = inject(DashboardDetalleService)
  private ordenCompraManagerService = inject(OrdenCompraManagerService)
  private requerimientoCompraManagerService = inject(RequerimientoCompraManagerService)

  private readonly adjuntoService = inject(DocumentosAdjuntosActionService)
  private readonly modalService = inject(NgbModal)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly impresionesLogisticaService = inject(ImpresionesLogisticaService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  title = ``
  usecase = signal<string>('')
  sender: DataHeaderDetalleDashboard = {
    disabled: true,
    codcli: '',
    periodo: -1,
    mes: -1,
  }

  dataList = signal<DashLogisticaResponse[]>([])
  haveData = computed(() => this.dataList().length > 0)

  tableHeader = computed(() => datatableDashLogistica(this.usecase()))

  altoContainer = 402

  titleTabla = computed(() => {
    const tipo = this.getTipoDocumento()
    const labels = { GI: 'Guía interna', RC: 'Requerimiento de compra', OC: 'Orden de compra' }
    return tipo ? labels[tipo] : 'Registro'
  })

  condicionesCeldas: CellRendered[] = [renderEstadoText]

  ngOnInit() {
    this.findAll()
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.DOUBLE_CLICK) this.printPDF(data.numint)
  }

  optionsDropdown = (row: DashLogisticaResponse): DropdownOption[] => [
    {
      icon: 'imprimir',
      text: 'Imprimir',
      action: () => this.printPDF(row.numint)
    },
    {
      icon: 'imprimir',
      text: 'Imprimir etiquetas',
      condition: this.getTipoDocumento() == 'GI' && row.situac == SITUACIONES_GUIAS.KARDEX,
      action: () => this.printEtiquetasPDF(row.numint)
    },
    {
      icon: 'visar',
      text: 'Visar',
      condition: ([CONSTANTES_DASH_LOGISTICA.RC_POR_VISAR.key, CONSTANTES_DASH_LOGISTICA.OC_POR_VISAR.key] as string[]).includes(this.usecase()),
      action: () => this.visar(row)
    },
    {
      icon: 'aprobar',
      text: 'Aprobar / Desaprobar',
      condition: this.usecase() == CONSTANTES_DASH_LOGISTICA.OC_POR_APROBAR.key,
      property: PERMISOS.aprobarOrdencompra,
      action: () => this.modalsComercialLogisticaService.openAprobarDocumento(row, TIPO_DOCUMENTO.ORDEN_COMPRA, () => this.findAll())
    },
    {
      icon: 'trazabilidad',
      text: 'Trazabilidad',
      action: () => this.modalsComercialLogisticaService.openTrazabilidad(row.numint)
    },
    {
      icon: 'agregar',
      text: 'Detalle documento',
      action: () => this.modalsComercialLogisticaService.openDetalleDocumento(row.numint)
    },
    {
      icon: 'trazabilidad',
      text: 'Documentos Adjuntos',
      action: () => this.adjuntoService.openAdjuntosCab(TIPO_DOCUMENTO.ORDEN_COMPRA, row.numint)
    }
  ]

  getTipoDocumento(): 'GI' | 'RC' | 'OC' | null {
    const entry = Object.entries(CONSTANTES_DASH_LOGISTICA).find(([, { key }]) => key == this.usecase())
    if (!entry) return null
    const [constKey] = entry
    if (constKey.startsWith('GI_')) return 'GI'
    if (constKey.startsWith('RC_')) return 'RC'
    if (constKey.startsWith('OC_')) return 'OC'
    return null
  }

  validate() {
    const { periodo, mes } = this.sender
    const tipo = this.getValueByKey(this.usecase())
    if (!tipo) return showError(this.toast, 'No se ha definido el tipo de consulta')
    if (periodo != -1 && !validaPeriodoSimple(periodo)) return showError(this.toast, 'Periodo no válido')
    if (mes != -1 && validaMes(mes)) return showError(this.toast, 'Mes no válido')
    return true
  }

  findAll() {
    if (!this.validate()) return
    const { codcli, periodo, mes } = this.sender
    const tipo = this.getValueByKey(this.usecase())
    this.dashboardDetalleService.findAllLogistica(codcli, periodo, mes, tipo).subscribe({
      next: (res) => this.dataList.set(res),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  getValueByKey(key: string): number | undefined {
    const found = Object.values(CONSTANTES_DASH_LOGISTICA).find((obj) => obj.key == key)
    return found?.value
  }

  printPDF(numint: number) {
    const tipo = this.getTipoDocumento()
    if (tipo == 'GI') return this.impresionesLogisticaService.printGuiaInternaPDF(1, numint)
    if (tipo == 'RC') return this.impresionesLogisticaService.printRequerimientoCompraPDF(3, numint)
    if (tipo == 'OC') return this.impresionesLogisticaService.printOrdenCompraPDF(1, numint)
  }

  printEtiquetasPDF(numint: number) {
    const _modalRef = this.modalService.open(MdBuscarEtiquetasComponent, configModal('md'))
    _modalRef.componentInstance.numint.set(numint)
  }

  async visar(row: DashLogisticaResponse) {
    const isOC = this.usecase() == CONSTANTES_DASH_LOGISTICA.OC_POR_VISAR.key
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de visar ${isOC ? 'la orden de compra' : 'el requerimiento de compra'}
            <b>${row.series}-${row.numdoc}</b>?`,
      showTextarea: false
    })
    if (!motivo) return
    const action = isOC ? this.ordenCompraManagerService.visar(row.numint) : this.requerimientoCompraManagerService.visar(row.numint)
    action.subscribe({
      next: (res) => handleSuccessApi(this.toast, () => this.findAll(), res.message),
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }
}