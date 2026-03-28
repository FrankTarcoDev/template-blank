import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { urlReport } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { EtiquetasActivasClasesFiltro, GuiaRemisionCanjeadasTransitoFiltro, IngresoSalidaMotivosPorMotivoFiltro, ResumenIngresoSalidaMotivosStockValorizadoAlmacenFiltro, StockMensualFamiliaKardexUnidadesFisicasFiltro, ValorizacionInventariosKardexFiltro } from '../models/reportes-logistica-filtro.model';
import { SesionService } from 'core-tsi';
import { ApiReportService } from '@shared/data-access/api-report.service';

@Injectable({
  providedIn: 'root'
})

export class ReportesLogisticaService {

  readonly apiReport = inject(ApiReportService)

  private readonly sesion = inject(SesionService)

  private get idCia() {
    return this.sesion.getIdCia()
  }

  //STOCK MENSUAL POR FAMILIA CON / SIN COSTOS
  printStockFamiliaCostosPDF(sender: StockMensualFamiliaKardexUnidadesFisicasFiltro, isConCosto: boolean = false) {
    let params = new HttpParams()
      .set('periodo', sender.periodo ?? '')
      .set('mes', sender.mes ?? '')
      .set('tipinv', sender.tipinv ?? '')
      .set('codalm', sender.codalm ?? '')
      .set('codmon', sender.codmon ?? '')
      .set('incCostos', isConCosto ? (sender.incCostos ?? '') : false)
      .set('incKilos', sender.incKilos ?? '')
      .set('incStocks', sender.incStocks ?? '')
      .set('clase1', sender.clase1 ?? -1)
      .set('claseCodigo1', sender.claseCodigo1 ?? -1)
      .set('clase2', sender.clase2 ?? -1)
      .set('claseCodigo2', sender.claseCodigo2 ?? -1)
      .set('orden', sender.orden ?? '')
      .set('id_cia', this.idCia)
    if (isConCosto) params = params.set('incStocksAduana', sender.incStocksAduana ?? '')
    const url = isConCosto ? `${urlReport}/articulo-reportes/stock-por-familia-pdf` : `${urlReport}/articulo-reportes/stock-por-familia-pdf/sincosto`
    return this.apiReport.get(url, params, API_MESSAGE.REPORT_STOCK_MENSUAL_FAMILIA_PDF)
  }

  downloadStockFamiliaCostosExcel(sender: StockMensualFamiliaKardexUnidadesFisicasFiltro, isConCosto: boolean = false) {
    let params = new HttpParams()
      .set('periodo', sender.periodo ?? '')
      .set('mes', sender.mes ?? '')
      .set('tipinv', sender.tipinv ?? '')
      .set('codalm', sender.codalm ?? '')
      .set('codmon', sender.codmon ?? '')
      .set('incCostos', isConCosto ? (sender.incCostos ?? '') : false)
      .set('incKilos', sender.incKilos ?? '')
      .set('incStocks', sender.incStocks ?? '')
      .set('clase1', sender.clase1 ?? -1)
      .set('claseCodigo1', sender.claseCodigo1 ?? -1)
      .set('clase2', sender.clase2 ?? -1)
      .set('claseCodigo2', sender.claseCodigo2 ?? -1)
      .set('orden', sender.orden ?? '')
      .set('agrupado', sender.agrupado ?? '')
    if (isConCosto) params = params.set('incStocksAduana', sender.incStocksAduana ?? '')
    return this.apiReport.get(`${urlReport}/articulo-reportes/v3/stock-por-familia-excel`, params, API_MESSAGE.REPORT_STOCK_MENSUAL_FAMILIA_EXCEL)
  }

  //KARDEX VALORIZADO
  printKardexValorizadoPDF(sender: StockMensualFamiliaKardexUnidadesFisicasFiltro) {
    const params = new HttpParams()
      .set('anio', sender.periodo ?? '')
      .set('mes', sender.mes ?? '')
      .set('tipinv', sender.tipinv ?? '')
      .set('codart', sender.codart ?? '')
      .set('moneda', sender.codmon ?? '')
      .set('clase01', sender.clase1 ?? -1)
      .set('codigo01', sender.claseCodigo1 ?? -1)
      .set('clase02', sender.clase2 ?? -1)
      .set('codigo02', sender.claseCodigo2 ?? -1)
      .set('codadd01', sender.codadd01 ?? '')
      .set('codadd02', sender.codadd02 ?? '')
      .set('incclase', sender.incclase ?? '')
    return this.apiReport.get(`${urlReport}/reportLogistica/kardex-valorizado.pdf`, params, API_MESSAGE.REPORT_KARDEX_VALORIZADO_PDF)
  }

  downloadKardexValorizadoExcel(sender: StockMensualFamiliaKardexUnidadesFisicasFiltro, isEstandar: boolean = false) {
    const params = new HttpParams()
      .set('anio', sender.periodo ?? '')
      .set('mes', sender.mes ?? '')
      .set('tipinv', sender.tipinv ?? '')
      .set('codart', sender.codart ?? '')
      .set('moneda', sender.codmon ?? '')
      .set('clase01', sender.clase1 ?? -1)
      .set('codigo01', sender.claseCodigo1 ?? -1)
      .set('clase02', sender.clase2 ?? -1)
      .set('codigo02', sender.claseCodigo2 ?? -1)
      .set('codadd01', sender.codadd01 ?? '')
      .set('codadd02', sender.codadd02 ?? '')
      .set('incclase', sender.incclase ?? '')
    const endpoint = isEstandar ? 'descarga-excel/estandar' : 'descarga-excel'
    return this.apiReport.get(`${urlReport}/reportLogistica/kardex-valorizado/${endpoint}`, params, API_MESSAGE.REPORT_KARDEX_VALORIZADO_EXCEL)
  }

  //VALORIZACION DE INVENTARIOS POR KARDEX
  printValorizacionInventariosKardexPDF(sender: ValorizacionInventariosKardexFiltro) {
    const params = new HttpParams()
      .set('codprov', sender.codprov ?? '')
      .set('fdesde', sender.fdesde ?? '')
      .set('fhasta', sender.fhasta ?? '')
      .set('numint', sender.numint ?? '')
      .set('codmon', sender.codmon ?? '')
    return this.apiReport.get(`${urlReport}/reportes/contabilidad/movarticulo/guia-ingreso/pdf`, params, API_MESSAGE.REPORT_VALORIZACION_INVENTARIOS_KARDEX_PDF)
  }

  //INGRESOS Y SALIDAS POR MOTIVO
  printIngresosSalidasMotivoPDF(sender: IngresoSalidaMotivosPorMotivoFiltro) {
    const params = new HttpParams()
      .set('fdesde', sender.fdesde ?? '')
      .set('fhasta', sender.fhasta ?? '')
      .set('tipinv', sender.tipinv ?? -1)
      .set('tipinvDesc', sender.tipinvDesc ?? '')
      .set('tipdoc', sender.tipdoc ?? -1)
      .set('codmot', sender.codmot ?? -1)
      .set('codalm', sender.codalm ?? -1)
      .set('codalmDesc', sender.codalmDesc ?? '')
      .set('costo', sender.costo ?? -1)
      .set('consigna', sender.consigna ?? '')
      .set('id', sender.id ?? '')
      .set('agrupa', sender.agrupa ?? -1)
      .set('resumen', sender.resumen)
    return this.apiReport.get(`${urlReport}/reportLogistica/public/ingresos-salidas-motivo.pdf`, params, API_MESSAGE.REPORT_INGRESOS_SALIDOS_MOTIVOS_PDF)
  }

  downloadIngresosSalidasMotivoExcel(sender: IngresoSalidaMotivosPorMotivoFiltro) {
    const params = new HttpParams()
      .set('fdesde', sender.fdesde ?? '')
      .set('fhasta', sender.fhasta ?? '')
      .set('tipinv', sender.tipinv ?? -1)
      .set('tipinvDesc', sender.tipinvDesc ?? '')
      .set('tipdoc', sender.tipdoc ?? -1)
      .set('codmot', sender.codmot ?? -1)
      .set('codalm', sender.codalm ?? -1)
      .set('codalmDesc', sender.codalmDesc ?? '')
      .set('costo', sender.costo ?? -1)
      .set('consigna', sender.consigna ?? '')
      .set('id', sender.id ?? '')
      .set('agrupa', sender.agrupa ?? -1)
      .set('resumen', sender.resumen)
    return this.apiReport.get(`${urlReport}/reportLogistica/public/ingresos-salidas-motivo/excel`, params, API_MESSAGE.REPORT_INGRESOS_SALIDOS_MOTIVOS_EXCEL)
  }

  //GUIAS REMISION CANJEADAS
  printGuiasRemisionCanjeadasPDF(sender: GuiaRemisionCanjeadasTransitoFiltro) {
    const params = new HttpParams()
      .set('tipdoc', 102)
      .set('fdesde', sender.fdesde ?? '')
      .set('fhasta', sender.fhasta ?? '')
      .set('tipo', sender.tipo ?? '')
      .set('resumen', sender.resumen ?? '')
      .set('excel', false)
    return this.apiReport.get(`${urlReport}/guia-remision/det-canjeados.pdf`, params, API_MESSAGE.REPORT_GUIA_REMISION_CANJEADAS_PDF)
  }

  downloadGuiasRemisionCanjeadasExcel(sender: GuiaRemisionCanjeadasTransitoFiltro) {
    const params = new HttpParams()
      .set('tipdoc', 102)
      .set('fdesde', sender.fdesde ?? '')
      .set('fhasta', sender.fhasta ?? '')
      .set('tipo', sender.tipo ?? '')
      .set('resumen', sender.resumen ?? '')
      .set('excel', true)
    return this.apiReport.get(`${urlReport}/guia-remision/det-canjeados`, params, API_MESSAGE.REPORT_GUIA_REMISION_CANJEADAS_EXCEL)
  }

  //ETIQUETAS ACTIVAS POR CLASES
  printEtiquetasActivasClasesPDF(sender: EtiquetasActivasClasesFiltro) {
    const tipinvValue = sender.tipinv == -1 ? '' : (sender.tipinv ?? '')
    const tipinvDesc = sender.tipinv == -1 ? '' : (sender.tipinvDesc ?? '')
    const codalmValue = sender.codalm == -1 ? '' : (sender.codalm ?? '')
    const codalmDesc = sender.codalm == -1 ? '' : (sender.codalmDesc ?? '')
    const ubicaValue = sender.ubica == -1 ? '' : (sender.ubica ?? '')
    const codfamValue = sender.codfam == 'nooption' ? '' : (sender.codfam ?? '')
    const codlinValue = sender.codlin == 'nooption' ? '' : (sender.codlin ?? '')
    const params = new HttpParams()
      .set('tipinv', tipinvValue)
      .set('tipinvDesc', tipinvDesc)
      .set('codalm', codalmValue)
      .set('codalmDesc', codalmDesc)
      .set('ubica', ubicaValue)
      .set('codfam', codfamValue)
      .set('codlin', codlinValue)
      .set('codart', sender.codart ?? '')
      .set('codprv', sender.codprv ?? '')
      .set('codprvDesc', sender.despro ?? '')
    return this.apiReport.get(`${urlReport}/reportLogistica/etiquetas-activas-familia-linea/pdf`, params, API_MESSAGE.REPORT_ETIQUETAS_ACTIVAS_CLASES_PDF)
  }

  //RESUMEN DE INGRESOS Y SALIDAS POR MOTIVOS
  printResumenIngresoSalidaMotivosPDF(sender: ResumenIngresoSalidaMotivosStockValorizadoAlmacenFiltro) {
    const tipinvValue = sender.tipinv == -1 ? '' : (sender.tipinv ?? '')
    const tipinvDesc = sender.tipinv == -1 ? '' : (sender.tipinvDesc ?? '')
    const codalmValue = sender.codalm == -1 ? '' : (sender.codalm ?? '')
    const codalmDesc = sender.codalm == -1 ? '' : (sender.codalmDesc ?? '')
    const mesValue = sender.mes == -1 ? '' : (sender.mes ?? '')
    const params = new HttpParams()
      .set('periodo', sender.periodo ?? '')
      .set('mes', mesValue)
      .set('tipinv', tipinvValue)
      .set('tipinvDesc', tipinvDesc)
      .set('codalm', codalmValue)
      .set('codalmDesc', codalmDesc)
    return this.apiReport.get(`${urlReport}/reportLogistica/public/ingresos-salidas-motivo-resumen.pdf`, params, API_MESSAGE.REPORT_RESUMEN_INGRESO_SALIDA_MOTIVOS_PDF)
  }

  downloadResumenIngresoSalidaMotivosExcel(sender: ResumenIngresoSalidaMotivosStockValorizadoAlmacenFiltro) {
    const tipinvValue = sender.tipinv == -1 ? '' : (sender.tipinv ?? '')
    const tipinvDesc = sender.tipinv == -1 ? '' : (sender.tipinvDesc ?? '')
    const codalmValue = sender.codalm == -1 ? '' : (sender.codalm ?? '')
    const codalmDesc = sender.codalm == -1 ? '' : (sender.codalmDesc ?? '')
    const mesValue = sender.mes == -1 ? '' : (sender.mes ?? '')
    const params = new HttpParams()
      .set('periodo', sender.periodo ?? '')
      .set('mes', mesValue)
      .set('tipinv', tipinvValue)
      .set('tipinvDesc', tipinvDesc)
      .set('codalm', codalmValue)
      .set('codalmDesc', codalmDesc)
    return this.apiReport.get(`${urlReport}/reportLogistica/public/ingresos-salidas-motivo-resumen/excel`, params, API_MESSAGE.REPORT_RESUMEN_INGRESO_SALIDA_MOTIVOS_EXCEL)
  }

  //RESUMEN DE STOCK VALORIZADO POR ALMACEN
  printResumenStockValorizadoAlmacenPDF(sender: ResumenIngresoSalidaMotivosStockValorizadoAlmacenFiltro) {
    const tipinvValue = sender.tipinv == -1 ? '' : (sender.tipinv ?? '')
    const params = new HttpParams()
      .set('periodo', sender.periodo ?? '')
      .set('mes', sender.mes ?? '')
      .set('tipinv', tipinvValue)
      .set('tipmon', sender.tipmon ?? '')
    return this.apiReport.get(`${urlReport}/reportLogistica/kardex-valorizado/resumen/pdf`, params, API_MESSAGE.REPORT_RESUMEN_STOCK_VALORIZADO_ALMACEN_PDF)
  }

  //KARDEX DE UNIDADES FISICAS
  printKardexUnidadesFisicasPDF(sender: StockMensualFamiliaKardexUnidadesFisicasFiltro) {
    const params = new HttpParams()
      .set('anio', sender.periodo ?? '')
      .set('mes', sender.mes ?? '')
      .set('tipinv', sender.tipinv ?? '')
      .set('codart', sender.codart ?? '')
      .set('moneda', sender.codmon ?? '')
      .set('clase01', sender.clase1 ?? -1)
      .set('codigo01', sender.claseCodigo1 ?? -1)
      .set('clase02', sender.clase2 ?? -1)
      .set('codigo02', sender.claseCodigo2 ?? -1)
      .set('incclase', sender.incclase ?? '')
    return this.apiReport.get(`${urlReport}/reportLogistica/public/kardex-und-fisicas.pdf`, params, API_MESSAGE.REPORT_KARDEX_UNIDADES_FISICAS_PDF)
  }

  downloadKardexUnidadesFisicasExcel(sender: StockMensualFamiliaKardexUnidadesFisicasFiltro) {
    const params = new HttpParams()
      .set('anio', sender.periodo ?? '')
      .set('mes', sender.mes ?? '')
      .set('tipinv', sender.tipinv ?? '')
      .set('codart', sender.codart ?? '')
      .set('moneda', sender.codmon ?? '')
      .set('clase01', sender.clase1 ?? -1)
      .set('codigo01', sender.claseCodigo1 ?? -1)
      .set('clase02', sender.clase2 ?? -1)
      .set('codigo02', sender.claseCodigo2 ?? -1)
      .set('incclase', sender.incclase ?? '')
    return this.apiReport.get(`${urlReport}/reportLogistica/public/kardex-und-fisicas/excel`, params, API_MESSAGE.REPORT_KARDEX_UNIDADES_FISICAS_EXCEL)
  }

  //GUIA DE TRANSITO
  printGuiaTransitoPDF(sender: GuiaRemisionCanjeadasTransitoFiltro) {
    const tipinvValue = sender.tipinv == -1 ? '' : (sender.tipinv ?? '')
    const codsucValue = sender.codsuc == -1 ? '' : (sender.codsuc ?? '')
    const params = new HttpParams()
      .set('fdesde', sender.fdesde ?? '')
      .set('fhasta', sender.fhasta ?? '')
      .set('tipinv', tipinvValue)
      .set('codsuc', codsucValue)
      .set('tipo', 2)
      .set('moneda', sender.moneda ?? '')
      .set('resumen', sender.resumen ?? '')
    return this.apiReport.get(`${urlReport}/reportLogistica/public/guias-transito`, params, API_MESSAGE.REPORT_GUIA_TRANSITO_PDF)
  }

  downloadGuiaTransitoExcel(sender: GuiaRemisionCanjeadasTransitoFiltro) {
    const tipinvValue = sender.tipinv == -1 ? '' : (sender.tipinv ?? '')
    const codsucValue = sender.codsuc == -1 ? '' : (sender.codsuc ?? '')
    const params = new HttpParams()
      .set('fdesde', sender.fdesde ?? '')
      .set('fhasta', sender.fhasta ?? '')
      .set('tipinv', tipinvValue)
      .set('codsuc', codsucValue)
      .set('tipo', 1)
      .set('moneda', sender.moneda ?? '')
      .set('resumen', sender.resumen ?? '')
    return this.apiReport.get(`${urlReport}/reportLogistica/public/guias-transito`, params, API_MESSAGE.REPORT_GUIA_TRANSITO_EXCEL)
  }
}