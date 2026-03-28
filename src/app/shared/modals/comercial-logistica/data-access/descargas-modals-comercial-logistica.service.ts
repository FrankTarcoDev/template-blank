import { inject, Injectable } from '@angular/core';
import { ModalsComercialLogisticaReportService } from './modals-comercial-logistica-report.service';
import { downloadDocument, errorImpresion } from 'shared-tsi';
import { AlertErrorService } from 'ng-components-tsi';
import { ConsultaKardexArticuloFiltro } from '../models/consulta-kardex-articulo-filtro';
import { VentasFacturaGuiaReportService } from '@comercial/ventas-factura-guia/data-access/ventas-factura-guia-report.service';
import { SesionService } from 'core-tsi';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { ComprobantePercepcionReportService } from '@comercial/percepcion/comprobante-percepcion/data-access/comprobante-percepcion-report.service';
import { GuiaInternaServiciosDespachoReportService } from 'modulos/logistica/guia-interna-servicios-despacho/data-access/guia-interna-servicios-despacho-report.service';
import { CotizacionReportService } from '@comercial/cotizacion/data-access/cotizacion-report.service';
import { OrdenPedidoReportService } from '@comercial/orden-pedido/data-access/orden-pedido-report.service';
import { GuiaRemisionReportService } from '@comercial/guia-remision/data-access/guia-remision-report.service';
import { OrdenCompraReportService } from 'modulos/logistica/orden-compra/data-access/orden-compra-report.service';
import { ImpresionesGeneralReportService } from './impresiones-general-report.service';
import { RequerimientoCompraReportService } from 'modulos/logistica/requerimiento-compra/data-access/requerimiento-compra-report.service';
import { ConsultaEtiquetasFiltro } from '../models/consulta-etiquetas-filtro';

@Injectable({
  providedIn: 'root'
})
export class DescargasModalsComercialLogisticaService {

  private modalsComercialLogisticaReportService = inject(ModalsComercialLogisticaReportService)

  private readonly ventasFacturaGuiaReportService = inject(VentasFacturaGuiaReportService)
  private readonly comprobantePercepcionReportService = inject(ComprobantePercepcionReportService)
  private readonly guiaInternaServiciosDespachoReportService = inject(GuiaInternaServiciosDespachoReportService)
  private readonly cotizacionReportService = inject(CotizacionReportService)
  private readonly ordenPedidoReportService = inject(OrdenPedidoReportService)
  private readonly guiaRemisionReportService = inject(GuiaRemisionReportService)
  private readonly ordenCompraReportService = inject(OrdenCompraReportService)
  private readonly impresionesGeneralReportService = inject(ImpresionesGeneralReportService)
  private readonly requerimientoCompraReportService = inject(RequerimientoCompraReportService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly sesion = inject(SesionService)

  private get cia() {
    return this.sesion.getCia()
  }

  private get idCia() {
    return this.sesion.getIdCia()
  }

  downloadArticulosWithStockByAlmacenExcel(tipo: number, tipinv: number, codtit: number, almacenes: string, incstock: boolean, anystock: string,
    codart?: string, descri?: string, femisi?: string, tipcamcab?: number, codmon?: string, incigvcab?: boolean, codprov?: string) {
    this.modalsComercialLogisticaReportService.downloadArticulosWithStockByAlmacenExcel(
      tipo,
      tipinv,
      codtit,
      almacenes,
      incstock,
      anystock,
      codart,
      descri,
      femisi,
      tipcamcab,
      codmon,
      incigvcab,
      codprov
    ).subscribe({
      next: (res) => downloadDocument(res, 'Stock por almacenes.xlsx'),
      error: (err) => errorImpresion(err.error, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  downloadKardexByArticuloExcel(sender: ConsultaKardexArticuloFiltro, nombre: string) {
    this.modalsComercialLogisticaReportService.downloadKardexByArticuloExcel(sender).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => errorImpresion(err.error, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  downloadEtiquetasGeneralExcel(sender: ConsultaEtiquetasFiltro, nombre: string) {
    this.modalsComercialLogisticaReportService.downloadEtiquetasGeneralExcel(sender).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => errorImpresion(err.error, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  downloadMovimientoByEtiquetaExcel(etiqueta: string, periodo: number, codalm: number, nombre: string) {
    this.modalsComercialLogisticaReportService.downloadMovimientoByEtiquetaExcel(etiqueta, periodo, codalm).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => errorImpresion(err.error, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  downloadPorDocumentoPDF(tipdoc: number, numint: number, series: string, numdoc: number) {
    const mapDocumento = {
      [TIPO_DOCUMENTO.FACTURA]: () => this.ventasFacturaGuiaReportService.downloadVentasFacturaGuiaPDF(3, numint, this.cia, tipdoc),
      [TIPO_DOCUMENTO.BOLETA]: () => this.ventasFacturaGuiaReportService.downloadVentasFacturaGuiaPDF(3, numint, this.cia, tipdoc),
      [TIPO_DOCUMENTO.NOTA_CREDITO]: () => this.ventasFacturaGuiaReportService.downloadVentasFacturaGuiaPDFv2(tipdoc, this.idCia, numint),
      [TIPO_DOCUMENTO.REQ_RENDICION]: () => this.comprobantePercepcionReportService.printEstandarPDF(numint),
      [TIPO_DOCUMENTO.GUIA_INTERNA]: () => this.guiaInternaServiciosDespachoReportService.printGuiaInternaEstandarPDF(1, numint, this.cia),
      [TIPO_DOCUMENTO.COTIZACION]: () => this.cotizacionReportService.printEstandarPDF(numint, this.cia),
      [TIPO_DOCUMENTO.ORDEN_PEDIDO]: () => this.ordenPedidoReportService.printEstandarPDF(1, numint, this.cia),
      [TIPO_DOCUMENTO.GUIA_REMISION]: () => this.guiaRemisionReportService.printEstandarPDF(numint, this.cia, false),
      [TIPO_DOCUMENTO.ORDEN_COMPRA]: () => this.ordenCompraReportService.printEstandarPDF(1, numint, this.cia),
      [TIPO_DOCUMENTO.ORDEN_COMPRA_IMPORTACION]: () => this.impresionesGeneralReportService.printOrdenCompraImportacionEstandarPDF(numint, this.cia),
      [TIPO_DOCUMENTO.DOC_IMPORTACION]: () => this.impresionesGeneralReportService.printDocumentoImportacionEstandarPDF(1, numint, this.cia),
      [TIPO_DOCUMENTO.REQ_COMPRA]: () => this.requerimientoCompraReportService.printEstandarPDF(1, numint, this.cia),
      [TIPO_DOCUMENTO.ORDEN_PRODUCCION]: () => this.impresionesGeneralReportService.printOrdenProduccionEstandarPDF(1, numint, this.cia)
    }
    const servicio$ = mapDocumento[tipdoc]?.()
    servicio$.subscribe({
      next: (res) => downloadDocument(res, `${this.sesion.getSession().ruc}-0${tipdoc}-${series}-${numdoc}.pdf`),
      error: () => { this.alertErrorService.mostrarModalError('No hay resultados.') }
    })
  }
}
