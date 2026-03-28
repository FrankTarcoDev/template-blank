import { Component, computed, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { SesionService } from 'core-tsi';
import { AlertErrorService, ButtonComponent, CellRendered, DobleInputComponent, handleErrorsApi, InputComponent, MdGenericoComponent, showError, TableAdvanceComponent, TableData, ToastService, CheckBoxComponent } from 'ng-components-tsi';
import { allMeses, capitalize } from 'shared-tsi';
import { datatableDocumentoPadreFacturacion, datatableDocumentoPadreCotizacion, datatableDocumentoPadreGuiaRemision, datatableDocumentoPadreOrdenPedido, datatableDocumentoPadreGuiaInterna, datatableDocumentoOrigen, datatableDocumentoPadreReqCompra, datatableDocumentoPadreNotaCredito, datatableDocumentoPadreOrdCompra, datatableDocumentoPadrePedidoMateriales } from '../../md-documento-padre/utils/datatable';
import { RecursosService } from '@shared/data-access/recursos.service';
import { CotizacionManagerService } from '@comercial/cotizacion/data-access/cotizacion-manager.service';
import { OrdenPedidoManagerService } from '@comercial/orden-pedido/data-access/orden-pedido-manager.service';
import { GuiaRemisionManagerService } from '@comercial/guia-remision/data-access/guia-remision-manager.service';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { VentasFacturaGuiaManagerService } from '@comercial/ventas-factura-guia/data-access/ventas-factura-guia-manager.service';
import { GuiaInternaServiciosDespachoManagerService } from 'modulos/logistica/guia-interna-servicios-despacho/data-access/guia-interna-servicios-despacho-manager.service';
import { RequerimientoCompraManagerService } from 'modulos/logistica/requerimiento-compra/data-access/requerimiento-compra-manager.service';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { SharedComercialLogisticaService } from '@shared/data-access/comercial-logistica/shared-comercial-logistica.service';
import { OrdenCompraManagerService } from 'modulos/logistica/orden-compra/data-access/orden-compra-manager.service';
import { OrdenDevolucionManagerService } from '@comercial/orden-devolucion/data-access/orden-devolucion-manager.service';
import { DocumentoPadre } from '../../md-documento-padre/models/documento-padre.model';
import { dontIncludePeriodoMes, onlyDetailsHeredados } from '../../md-documento-padre/utils/constantes';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { ESTADOS } from 'modulos/logistica/orden-compra/helper/crear-opciones-menu-list';

export interface ConfigDocumentoPadre {
  docref: number
  codmon?: string
  codcli?: string
  descli?: string
  disabledCliente?: boolean
  isDocOrigen?: boolean
  codmot?: number
  updateAlmacenDestino?: boolean
  updateAlmacenDefecto?: boolean
  codalmDefecto?: number
  desalmDefecto?: string
  simple?: boolean
  onlyReturn?: boolean
  regcomMode?: boolean
  isProveedor?: boolean
  allDisabledCliente?: boolean
  isDocVarios?: boolean
}

const mapTitle = {
  [TIPO_DOCUMENTO.FACTURA]: 'Facturas',
  [TIPO_DOCUMENTO.BOLETA]: 'Boletas',
  [TIPO_DOCUMENTO.NOTA_CREDITO]: 'Notas de crédito',
  [TIPO_DOCUMENTO.COTIZACION]: 'Cotizaciones aprobadas',
  [TIPO_DOCUMENTO.ORDEN_PEDIDO]: 'Ordenes de pedidos pendientes',
  [TIPO_DOCUMENTO.GUIA_REMISION]: 'Guía de remisión relacionadas',
  [TIPO_DOCUMENTO.GUIA_INTERNA]: 'Guías internas pendientes',
  [TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION]: 'Guías internas de producción pendientes',
  [TIPO_DOCUMENTO.GUIA_INTERNA_SERVICIOS]: 'Guías internas de servicios pendientes',
  [TIPO_DOCUMENTO.ORDEN_COMPRA]: 'Orden de compra',
  [TIPO_DOCUMENTO.REQ_COMPRA]: 'Requerimiento de compra',
  [TIPO_DOCUMENTO.REQ_COMPRA_IMPORTACION]: 'Requerimiento de compra de importación',
  [TIPO_DOCUMENTO.PEDIDO_MATERIALES]: 'Pedidos de materiales',
  [TIPO_DOCUMENTO.ORDEN_DEVOLUCION]: 'Órdenes de devolución',
  [TIPO_DOCUMENTO.DOC_ORIGEN]: 'Buscar comprobante de origen'
}

const mapTable = {
  [TIPO_DOCUMENTO.FACTURA]: datatableDocumentoPadreFacturacion,
  [TIPO_DOCUMENTO.BOLETA]: datatableDocumentoPadreFacturacion,
  [TIPO_DOCUMENTO.NOTA_CREDITO]: datatableDocumentoPadreNotaCredito,
  [TIPO_DOCUMENTO.COTIZACION]: datatableDocumentoPadreCotizacion,
  [TIPO_DOCUMENTO.ORDEN_PEDIDO]: datatableDocumentoPadreOrdenPedido,
  [TIPO_DOCUMENTO.GUIA_REMISION]: datatableDocumentoPadreGuiaRemision,
  [TIPO_DOCUMENTO.GUIA_INTERNA]: datatableDocumentoPadreGuiaInterna,
  [TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION]: datatableDocumentoPadreGuiaInterna,
  [TIPO_DOCUMENTO.GUIA_INTERNA_SERVICIOS]: datatableDocumentoPadreGuiaInterna,
  [TIPO_DOCUMENTO.ORDEN_COMPRA]: datatableDocumentoPadreOrdCompra,
  [TIPO_DOCUMENTO.REQ_COMPRA]: datatableDocumentoPadreReqCompra,
  [TIPO_DOCUMENTO.REQ_COMPRA_IMPORTACION]: datatableDocumentoPadreReqCompra,
  [TIPO_DOCUMENTO.PEDIDO_MATERIALES]: datatableDocumentoPadrePedidoMateriales,
  [TIPO_DOCUMENTO.ORDEN_DEVOLUCION]: datatableDocumentoPadreOrdenPedido,
  [TIPO_DOCUMENTO.DOC_ORIGEN]: datatableDocumentoOrigen
}

const mapClienteOrProveedor = {
  [TIPO_DOCUMENTO.ORDEN_COMPRA]: 'proveedor',
  [TIPO_DOCUMENTO.REQ_COMPRA]: 'proveedor',
  [TIPO_DOCUMENTO.REQ_COMPRA_IMPORTACION]: 'proveedor',
  [TIPO_DOCUMENTO.GUIA_INTERNA]: 'proveedor'
}

@Component({
  selector: 'app-md-documento-padre-mejorado',
  imports: [MdGenericoComponent, ButtonComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent, CheckBoxComponent, TableAdvanceComponent],
  templateUrl: './md-documento-padre-mejorado.component.html',
  animations: [fadeInOut]
})

export class MdDocumentoPadreMejoradoComponent {

  private readonly sesion = inject(SesionService)
  private readonly recursos = inject(RecursosService)
  private readonly cotizacionManagerService = inject(CotizacionManagerService)
  private readonly ordenPedidoManagerService = inject(OrdenPedidoManagerService)
  private readonly guiaRemisionManagerService = inject(GuiaRemisionManagerService)
  private readonly ordenDevolucionManagerService = inject(OrdenDevolucionManagerService)
  private readonly guiaInternaServiciosDespachoManagerService = inject(GuiaInternaServiciosDespachoManagerService)
  private readonly ventasFacturaGuiaManagerService = inject(VentasFacturaGuiaManagerService)
  private readonly requerimientoCompraManagerService = inject(RequerimientoCompraManagerService)
  private readonly ordenCompraManagerService = inject(OrdenCompraManagerService)
  private readonly sharedComercialLogisticaService = inject(SharedComercialLogisticaService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)
  private readonly activeModal = inject(NgbActiveModal)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)

  title = computed(() => mapTitle[this.docref()] ?? 'Cotizaciones Aprobadas')

  wlabel = 100

  docref = signal<number>(100)
  type = computed(() => mapClienteOrProveedor[this.docref()] ?? 'cliente')
  typeLabel = computed(() => capitalize(mapClienteOrProveedor[this.docref()] ?? 'cliente'))

  monedasList = this.sesion.getMonedas().filter(m => m.codmon != 'EUR')
  sucursalList = this.sesion.getSucursales()
  mesesList = allMeses
  tiposDocumentosList = [
    { codigo: 1, descri: 'FACTURA' },
    { codigo: 3, descri: 'BOLETA' }
  ]

  sender = {
    codcli: '',
    descli: '',
    codsuc: this.sesion.getSucursalSelected(),
    moneda: 'PEN',
    periodo: this.recursos.getPeriodoActual(),
    mes: this.recursos.getMesActual(),
    femisi: this.recursos.getFechaActual(),
    nocodcli: true,
    disabledCliente: false,
    tipdoc: null,
    codmot: null,
    swcompr: true,
    showTodosCliente: true
  }

  dataList = signal<DocumentoPadre[]>([])
  haveData = computed(() => this.dataList().length > 0)
  header = computed(() => this.resolveHeader(this.docref(), this.isRadio()))
  altoContainer = computed(() => this.showCheckCompras() ? 460 : this.updateAlmacenDestino() || this.updateAlmacenDefecto() ? 455 : 440)

  selectedRow = signal<any>(null)
  isRadio = signal<boolean>(false)
  selectedItems = signal<string[]>([])
  haveSelected = computed(() => this.selectedItems().length > 0)
  acceptDisabled = computed(() => this.isRadio() ? !!this.selectedRow() : this.haveSelected())

  selectedItemsConFirst = computed(() => {
    const items = this.selectedItems()
    return items.map((item, index) => {
      const parsed = JSON.parse(item)
      return { ...parsed, first: index == 0 }
    })
  })

  onlyReturn: boolean = false
  regcomMode: boolean = false
  isDocVarios: boolean = false
  labelCheckCompras = 'Valida registro de compras'
  showCheckCompras = computed(() => this.docref() == TIPO_DOCUMENTO.ORDEN_COMPRA && this.regcomMode)

  isDocOrigen = signal<boolean>(false)
  updateAlmacenDestino = signal<boolean>(false)
  updateAlmacenDefecto = signal<boolean>(false)
  codalmDefecto = signal<number>(null)
  desalmDefecto = signal<string>('')
  codalmDestino = signal<number>(null)
  isProveedor = signal<boolean>(false)

  dontIncludePeriodoMes = computed(() => dontIncludePeriodoMes.includes(this.docref()))
  onlyDetailsHeredados = computed(() => onlyDetailsHeredados.includes(this.docref()))

  condicionesCeldas: CellRendered[] = [
    {
      matches: (col) => col == 'situac',
      render: (value) => {
        const mapSituc = {
          'B': 'Aprobada',
          'G': 'OD Parcial',
          'Q': 'Con guia de despacho'
        }
        return { text: mapSituc[value] }
      }
    }
  ]

  ngOnInit() {
    if (this.isDocOrigen()) this.sender.tipdoc = TIPO_DOCUMENTO.FACTURA
    if (this.isDocVarios) this.labelCheckCompras = 'Valida aplicación en anticipo'
  }

  resolveHeader(docref: number, isRadio: boolean) {
    const header = mapTable[docref]
    const newHeader = isRadio ? header : header.slice(1)
    return newHeader
  }

  selectRow(result: any) { this.selectedRow.set(result) }

  private readonly mapApi = {
    [TIPO_DOCUMENTO.FACTURA]: (d: any) => this.ventasFacturaGuiaManagerService.findFacturas(d.codcli, d.moneda, d.codsuc, d.femisi, Number(d.periodo), d.mes),
    [TIPO_DOCUMENTO.BOLETA]: (d: any) => this.ventasFacturaGuiaManagerService.findBoletas(d.codcli, d.moneda, d.codsuc, d.femisi, Number(d.periodo), d.mes),
    [TIPO_DOCUMENTO.NOTA_CREDITO]: (d: any) => this.ventasFacturaGuiaManagerService.findNotasCredito(d.codcli, d.moneda, d.codsuc, d.femisi, Number(d.periodo), d.mes),
    [TIPO_DOCUMENTO.COTIZACION]: (d: any) => this.cotizacionManagerService.findAprobados(d.codcli, d.moneda, d.codsuc, d.femisi, Number(d.periodo), d.mes),
    [TIPO_DOCUMENTO.ORDEN_PEDIDO]: (d: any) => this.ordenPedidoManagerService.findPendientes(d.codcli, d.moneda, d.codsuc, d.femisi, Number(d.periodo), d.mes, d.codmot),
    [TIPO_DOCUMENTO.GUIA_REMISION]: (d: any) => this.guiaRemisionManagerService.findRelacionados(d.codcli, d.moneda, d.codsuc, d.femisi, Number(d.periodo), d.mes, d.codmot),
    [TIPO_DOCUMENTO.GUIA_INTERNA]: (d: any) => this.guiaInternaServiciosDespachoManagerService.findGuiaInternaPendientes(d.codcli, d.moneda, d.codsuc, d.femisi, Number(d.periodo), d.mes, d.codmot, this.regcomMode ? 'N' : null),
    [TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION]: (d: any) => this.guiaInternaServiciosDespachoManagerService.findGuiasInternasProduccionPendientes(d.codcli, Number(d.periodo), d.mes, d.codmot, d.moneda, d.codsuc),
    [TIPO_DOCUMENTO.GUIA_INTERNA_SERVICIOS]: (d: any) => this.guiaInternaServiciosDespachoManagerService.findGuiasInternasServiciosPendientes(d.codcli, Number(d.periodo), d.mes, d.codmot, d.moneda, d.codsuc),
    [TIPO_DOCUMENTO.ORDEN_COMPRA]: (d: any) => this.ordenCompraManagerService.findPendientes(d.codcli, d.moneda, d.codsuc, d.femisi, Number(d.periodo), d.mes, !this.isDocVarios ? 1 : null, !this.isDocVarios ? d.codmot : null, this.regcomMode, ESTADOS.APROBADO, this.sender.swcompr ? !this.isDocVarios ? 'A' : 'S' : null,),
    [TIPO_DOCUMENTO.REQ_COMPRA]: (d: any) => this.requerimientoCompraManagerService.findPendientes(d.codcli, d.moneda, d.codsuc, d.femisi, Number(d.periodo), d.mes),
    [TIPO_DOCUMENTO.REQ_COMPRA_IMPORTACION]: (d: any) => this.requerimientoCompraManagerService.findPendientesImportacion(d.codcli, d.moneda, d.codsuc, d.femisi),
    [TIPO_DOCUMENTO.PEDIDO_MATERIALES]: (d: any) => this.ordenPedidoManagerService.findMaterialesPendientes(d.codcli, d.moneda, d.codsuc, d.femisi, Number(d.periodo), d.mes, d.codmot),
    [TIPO_DOCUMENTO.ORDEN_DEVOLUCION]: (d: any) => this.ordenDevolucionManagerService.findPendientes(d.codcli, d.moneda, d.codsuc, d.femisi, Number(d.periodo), d.mes, d.codmot),
    [TIPO_DOCUMENTO.DOC_ORIGEN]: (d: any) => this.ventasFacturaGuiaManagerService.findComprobanteOrigen(d.codcli, d.moneda, d.codsuc, Number(d.periodo), d.mes, d.tipdoc)
  }

  getData() {
    const api$ = this.mapApi[this.docref()]
    if (!api$) {
      this.toast.warning('Advertencia', `No existe API para el tipo de documento ${this.docref()}`)
      return
    }
    const call = api$(this.sender)
    call.subscribe({
      next: (res) => {
        this.dataList.set(res)
      },
      error: () => {
        this.toast.warning('Advertencia', 'No se encontrarón resultados')
        this.dataList.set([])
      }
    })
  }

  resolveNumints(): { first: DocumentoPadre, numint: number, numints: string } { // CASO DE USO ISRADIO (SELECCION UNICA), CASO DE USO 2 (SELECCION MULTIPLE)
    const seleccionados = this.isRadio() ? [this.selectedRow()] : this.selectedItemsConFirst()
    const first = this.isRadio() ? seleccionados[0] : seleccionados.find(i => i.first)
    return { first, numint: first?.numint, numints: seleccionados.map(i => i.numint).join(',') }
  }

  validate() {
    const isValid = this.acceptDisabled()
    if (!isValid) return showError(this.toast, 'Para heredar documentos es necesario seleccionar un ítem.')
    return true
  }

  heredateData() {
    if (!this.validate()) return
    const { numint, numints } = this.resolveNumints()
    if (this.onlyReturn) {
      this.activeModal.close(this.resolveNumints())
      return
    }
    const mapApi = {
      [TIPO_DOCUMENTO.FACTURA]: () => this.ventasFacturaGuiaManagerService.heredarFacturas(numint, numints),
      [TIPO_DOCUMENTO.BOLETA]: () => this.ventasFacturaGuiaManagerService.heredarBoletas(numint, numints),
      [TIPO_DOCUMENTO.NOTA_CREDITO]: () => this.ventasFacturaGuiaManagerService.heredarNotasCredito(numint, numints),
      [TIPO_DOCUMENTO.COTIZACION]: () => this.cotizacionManagerService.heredar(numint, numints),
      [TIPO_DOCUMENTO.ORDEN_PEDIDO]: () => this.ordenPedidoManagerService.heredar(numint, numints),
      [TIPO_DOCUMENTO.GUIA_REMISION]: () => this.guiaRemisionManagerService.heredar(numint, numints),
      [TIPO_DOCUMENTO.GUIA_INTERNA]: () => this.sharedComercialLogisticaService.findDetallePendientes(numints),
      [TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION]: () => this.sharedComercialLogisticaService.findDetallePendientes(numints),
      [TIPO_DOCUMENTO.ORDEN_COMPRA]: () => this.sharedComercialLogisticaService.findDetallePendientes(numints),
      [TIPO_DOCUMENTO.REQ_COMPRA]: () => this.sharedComercialLogisticaService.findDetallePendientes(numints),
      [TIPO_DOCUMENTO.REQ_COMPRA_IMPORTACION]: () => this.sharedComercialLogisticaService.findDetallePendientes(numints),
      [TIPO_DOCUMENTO.PEDIDO_MATERIALES]: () => this.ordenPedidoManagerService.heredarMateriales(numint, numints),
      [TIPO_DOCUMENTO.ORDEN_DEVOLUCION]: () => this.sharedComercialLogisticaService.findDetallePendientes(numints),
      [TIPO_DOCUMENTO.DOC_ORIGEN]: () => this.ventasFacturaGuiaManagerService.heredarComprobanteOrigen(this.sender.tipdoc, numint)
    }
    const api$ = mapApi[this.docref()]
    if (!api$) {
      this.toast.warning('Advertencia', `No existe API para heredar el tipo de documento ${this.docref()}`)
      return
    }
    api$().subscribe({
      next: (res) => {
        const tipdoc = this.docref() == 999 ? this.sender.tipdoc : this.docref()
        const withAlmacen = this.updateAlmacenDestino() || this.updateAlmacenDefecto()
        let codalm = null
        if (this.onlyDetailsHeredados()) {
          if (this.updateAlmacenDestino()) {
            codalm = this.codalmDestino()
          } else if (this.updateAlmacenDefecto()) {
            codalm = this.codalmDefecto()
          }
          const mapItem = (item: any) => ({ ...item, tipdoc, first: item.numint == numint, ...(withAlmacen && { codalm: codalm || item.codalm }) })
          const result = Array.isArray(res) ? res.map(mapItem) : mapItem(res)
          this.activeModal.close(result)
        } else {
          if (withAlmacen) {
            if (this.updateAlmacenDestino()) {
              codalm = this.codalmDestino()
            } else if (this.updateAlmacenDefecto()) {
              codalm = this.codalmDefecto()
            }
            const detailsWithAlmacen = { ...res, detallePendiente: res.detallePendiente?.map(det => ({ ...det, codalm: codalm || det.codalm })) }
            const resWithTipdocCodalm = { ...detailsWithAlmacen, tipdoc: tipdoc }
            this.activeModal.close(resWithTipdocCodalm)
            return
          }
          const resWithTipdoc = { ...res, tipdoc: tipdoc }
          this.activeModal.close(resWithTipdoc)
        }
      }, error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  openDetalleDocumento(row: DocumentoPadre) { this.modalsComercialLogisticaService.openDetalleDocumento(row.numint) }
}