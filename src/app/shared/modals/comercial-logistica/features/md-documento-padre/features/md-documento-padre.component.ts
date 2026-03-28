import { Component, computed, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { SesionService } from 'core-tsi';
import { AlertErrorService, ButtonComponent, CellRendered, DobleInputComponent, handleErrorsApi, InputComponent, MdGenericoComponent, TableAdvanceComponent, TableData, ToastService } from 'ng-components-tsi';
import { allMeses, validarVacioAndNull } from 'shared-tsi';
import { DocumentoPadre } from '../models/documento-padre.model';
import { datatableDocumentoPadreFacturacion, datatableDocumentoPadreCotizacion, datatableDocumentoPadreGuiaRemision, datatableDocumentoPadreOrdenPedido, datatableDocumentoPadreGuiaInterna, datatableDocumentoOrigen, datatableDocumentoPadreReqCompra, datatableDocumentoPadreNotaCredito, datatableDocumentoPadreOrdCompra, datatableDocumentoPadrePedidoMateriales } from '../utils/datatable';
import { RecursosService } from '@shared/data-access/recursos.service';
import { CotizacionManagerService } from '@comercial/cotizacion/data-access/cotizacion-manager.service';
import { OrdenPedidoManagerService } from '@comercial/orden-pedido/data-access/orden-pedido-manager.service';
import { GuiaRemisionManagerService } from '@comercial/guia-remision/data-access/guia-remision-manager.service';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { VentasFacturaGuiaManagerService } from '@comercial/ventas-factura-guia/data-access/ventas-factura-guia-manager.service';
import { GuiaInternaServiciosDespachoManagerService } from 'modulos/logistica/guia-interna-servicios-despacho/data-access/guia-interna-servicios-despacho-manager.service';
import { RequerimientoCompraManagerService } from 'modulos/logistica/requerimiento-compra/data-access/requerimiento-compra-manager.service';
import { onlyDetailsHeredados, dontIncludePeriodoMes } from '../utils/constantes';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { SharedComercialLogisticaService } from '@shared/data-access/comercial-logistica/shared-comercial-logistica.service';
import { OrdenCompraManagerService } from 'modulos/logistica/orden-compra/data-access/orden-compra-manager.service';
import { OrdenDevolucionManagerService } from '@comercial/orden-devolucion/data-access/orden-devolucion-manager.service';

@Component({
  selector: 'app-md-documento-padre',
  imports: [MdGenericoComponent, ButtonComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent, TableAdvanceComponent],
  templateUrl: './md-documento-padre.component.html'
})

export class MdDocumentoPadreComponent {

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

  title = 'Cotizaciones Aprobadas'
  mapTitle = {
    [TIPO_DOCUMENTO.FACTURA]: 'Facturas',
    [TIPO_DOCUMENTO.BOLETA]: 'Boletas',
    [TIPO_DOCUMENTO.NOTA_CREDITO]: 'Notas de crédito',
    [TIPO_DOCUMENTO.COTIZACION]: 'Cotizaciones aprobadas',
    [TIPO_DOCUMENTO.ORDEN_PEDIDO]: 'Ordenes de pedidos pendientes',
    [TIPO_DOCUMENTO.GUIA_REMISION]: 'Guía de remisión relacionadas',
    [TIPO_DOCUMENTO.GUIA_INTERNA]: 'Guías internas pendientes',
    [TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION]: 'Guías internas de producción pendientes',
    [TIPO_DOCUMENTO.ORDEN_COMPRA]: 'Orden de compra',
    [TIPO_DOCUMENTO.REQ_COMPRA]: 'Requerimiento de compra',
    [TIPO_DOCUMENTO.REQ_COMPRA_IMPORTACION]: 'Requerimiento de compra de importación',
    [TIPO_DOCUMENTO.PEDIDO_MATERIALES]: 'Pedidos de materiales',
    [TIPO_DOCUMENTO.ORDEN_DEVOLUCION]: 'Órdenes de devolución',
    [TIPO_DOCUMENTO.DOC_ORIGEN]: 'Buscar comprobante de origen'
  }

  monedasList = this.sesion.getMonedas().filter(m => m.codmon != 'EUR')
  sucursalList = this.sesion.getSucursales()
  mesesList = allMeses
  documentosList = [
    { codigo: 1, descri: 'Factura' },
    { codigo: 3, descri: 'Boleta' },
    { codigo: null, descri: 'Todos' },
  ]
  tiposDocumentosList = [
    { codigo: 1, descri: 'FACTURA' },
    { codigo: 3, descri: 'BOLETA' }
  ]

  docref = signal<number>(100)
  sender = {
    codcli: '',
    descli: '',
    codsuc: this.sesion.getSucursalSelected(),
    moneda: 'PEN',
    periodo: this.recursos.getPeriodoActual(),
    mes: this.recursos.getMesActual(),
    femisi: this.recursos.getFechaActual(),
    nocodcli: true,
    tipdoc: null,
    codmot: null
  }

  dataList = signal<DocumentoPadre[]>([])
  mapTable = {
    [TIPO_DOCUMENTO.FACTURA]: datatableDocumentoPadreFacturacion,
    [TIPO_DOCUMENTO.BOLETA]: datatableDocumentoPadreFacturacion,
    [TIPO_DOCUMENTO.NOTA_CREDITO]: datatableDocumentoPadreNotaCredito,
    [TIPO_DOCUMENTO.COTIZACION]: datatableDocumentoPadreCotizacion,
    [TIPO_DOCUMENTO.ORDEN_PEDIDO]: datatableDocumentoPadreOrdenPedido,
    [TIPO_DOCUMENTO.GUIA_REMISION]: datatableDocumentoPadreGuiaRemision,
    [TIPO_DOCUMENTO.GUIA_INTERNA]: datatableDocumentoPadreGuiaInterna,
    [TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION]: datatableDocumentoPadreGuiaInterna,
    [TIPO_DOCUMENTO.ORDEN_COMPRA]: datatableDocumentoPadreOrdCompra,
    [TIPO_DOCUMENTO.REQ_COMPRA]: datatableDocumentoPadreReqCompra,
    [TIPO_DOCUMENTO.REQ_COMPRA_IMPORTACION]: datatableDocumentoPadreReqCompra,
    [TIPO_DOCUMENTO.PEDIDO_MATERIALES]: datatableDocumentoPadrePedidoMateriales,
    [TIPO_DOCUMENTO.ORDEN_DEVOLUCION]: datatableDocumentoPadreOrdenPedido,
    [TIPO_DOCUMENTO.DOC_ORIGEN]: datatableDocumentoOrigen
  }
  altoContainer = 440

  selectedRow = signal<any>(null)
  isRadio = signal<boolean>(false)
  selectedItems = signal<string[]>([])
  selectedItemsConFirst = computed(() => {
    const items = this.selectedItems()
    return items.map((item, index) => {
      const parsed = JSON.parse(item)
      return { ...parsed, first: index == 0 }
    })
  })

  isDocOrigen = signal<boolean>(false)
  updateAlmacen = signal<boolean>(false)
  codalmDestino = signal<number>(null)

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
    this.documentosList = this.documentosList.filter(item => item.codigo == this.sender.tipdoc || item.codigo == null)
    this.validarRadio()
    if (this.isDocOrigen()) this.sender.tipdoc = TIPO_DOCUMENTO.FACTURA
    const headerFacturacion = this.getHeaderFacturacion()
    this.mapTable[TIPO_DOCUMENTO.FACTURA] = headerFacturacion
    this.mapTable[TIPO_DOCUMENTO.BOLETA] = headerFacturacion
    this.mapTable[TIPO_DOCUMENTO.NOTA_CREDITO] = headerFacturacion
  }

  validarRadio() {
    const header = this.mapTable[this.docref()]
    const nuevo = this.isRadio() ? header : header.slice(1)
    this.mapTable[this.docref()] = nuevo
  }

  getHeaderFacturacion(): TableData[] {
    const baseHeader = this.docref() == TIPO_DOCUMENTO.NOTA_CREDITO ? datatableDocumentoPadreNotaCredito : datatableDocumentoPadreFacturacion
    return this.isRadio() ? baseHeader : baseHeader.slice(1)
  }

  selectRow(result: any) { this.selectedRow.set(result) }

  getData() {
    const { codcli, codsuc, moneda, periodo, mes, femisi, codmot, tipdoc } = this.sender
    const mapApi = {
      [TIPO_DOCUMENTO.FACTURA]: () => this.ventasFacturaGuiaManagerService.findFacturas(codcli, moneda, codsuc, femisi, Number(periodo), mes),
      [TIPO_DOCUMENTO.BOLETA]: () => this.ventasFacturaGuiaManagerService.findBoletas(codcli, moneda, codsuc, femisi, Number(periodo), mes),
      [TIPO_DOCUMENTO.NOTA_CREDITO]: () => this.ventasFacturaGuiaManagerService.findNotasCredito(codcli, moneda, codsuc, femisi, Number(periodo), mes),
      [TIPO_DOCUMENTO.COTIZACION]: () => this.cotizacionManagerService.findAprobados(codcli, moneda, codsuc, femisi, Number(periodo), mes),
      [TIPO_DOCUMENTO.ORDEN_PEDIDO]: () => this.ordenPedidoManagerService.findPendientes(codcli, moneda, codsuc, femisi, Number(periodo), mes, codmot),
      [TIPO_DOCUMENTO.GUIA_REMISION]: () => this.guiaRemisionManagerService.findRelacionados(codcli, moneda, codsuc, femisi, Number(periodo), mes, codmot),
      [TIPO_DOCUMENTO.GUIA_INTERNA]: () => this.guiaInternaServiciosDespachoManagerService.findGuiaInternaPendientes(codcli, moneda, codsuc, femisi, Number(periodo), mes, codmot),
      [TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION]: () => this.guiaInternaServiciosDespachoManagerService.findGuiasInternasProduccionPendientes(codcli, Number(periodo), mes, codmot, moneda, codsuc),
      [TIPO_DOCUMENTO.ORDEN_COMPRA]: () => this.ordenCompraManagerService.findPendientes(codcli, moneda, codsuc, femisi, Number(periodo), mes, 1, codmot),
      [TIPO_DOCUMENTO.REQ_COMPRA]: () => this.requerimientoCompraManagerService.findPendientes(codcli, moneda, codsuc, femisi, Number(periodo), mes),
      [TIPO_DOCUMENTO.REQ_COMPRA_IMPORTACION]: () => this.requerimientoCompraManagerService.findPendientesImportacion(codcli, moneda, codsuc, femisi),
      [TIPO_DOCUMENTO.PEDIDO_MATERIALES]: () => this.ordenPedidoManagerService.findMaterialesPendientes(codcli, moneda, codsuc, femisi, Number(periodo), mes, codmot),
      [TIPO_DOCUMENTO.ORDEN_DEVOLUCION]: () => this.ordenDevolucionManagerService.findPendientes(codcli, moneda, codsuc, femisi, Number(periodo), mes, codmot),
      [TIPO_DOCUMENTO.DOC_ORIGEN]: () => this.ventasFacturaGuiaManagerService.findComprobanteOrigen(codcli, moneda, codsuc, Number(periodo), mes, tipdoc)
    }
    const api$ = mapApi[this.docref()]
    if (!api$) {
      this.toast.warning('Advertencia', `No existe API para el tipo de documento ${this.docref()}`)
      return
    }
    api$().subscribe({
      next: (res) => {
        this.dataList.set(res)
      },
      error: () => {
        this.toast.warning('Advertencia', 'No se encontrarón resultados')
        this.dataList.set([])
      }
    })
  }

  heredateData() {
    let numint: number
    let numints: string

    if (!this.isRadio()) {
      const seleccionados = this.selectedItemsConFirst()
      const firstItem = seleccionados.find(i => i.first)
      if (!firstItem) {
        this.alertErrorService.mostrarModalError('Para heredar documentos es necesario seleccionar al menos un ítem.')
        return
      }

      numint = firstItem.numint
      numints = seleccionados.map(i => i.numint).join(',')

    } else {
      if (!validarVacioAndNull(this.selectedRow())) {
        this.alertErrorService.mostrarModalError('Para heredar documentos es necesario seleccionar un ítem.')
        return
      }
      numint = this.selectedRow().numint
      numints = String(numint)
    }

    const mapApi = {
      [TIPO_DOCUMENTO.FACTURA]: () => this.ventasFacturaGuiaManagerService.heredarFacturas(numint, numints),
      [TIPO_DOCUMENTO.BOLETA]: () => this.ventasFacturaGuiaManagerService.heredarBoletas(numint, numints),
      [TIPO_DOCUMENTO.NOTA_CREDITO]: () => this.ventasFacturaGuiaManagerService.heredarNotasCredito(numint, numints),
      [TIPO_DOCUMENTO.COTIZACION]: () => this.cotizacionManagerService.heredar(numint, numints),
      [TIPO_DOCUMENTO.ORDEN_PEDIDO]: () => this.ordenPedidoManagerService.heredar(numint, numints),
      [TIPO_DOCUMENTO.GUIA_REMISION]: () => this.sharedComercialLogisticaService.findDetallePendientes(numints),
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
        if (this.onlyDetailsHeredados()) {
          const withAlmacen = this.updateAlmacen()
          const codalm = this.codalmDestino()
          const mapItem = (item: any) => ({ ...item, tipdoc, first: item.numint == numint, ...(withAlmacen && { codalm }) })
          const result = Array.isArray(res) ? res.map(mapItem) : mapItem(res)
          this.activeModal.close(result)
        } else {
          if (this.updateAlmacen()) {
            const detailsWithAlmacen = { ...res, detallePendiente: res.detallePendiente?.map(det => ({ ...det, codalm: this.codalmDestino() || det.codalm })) }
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