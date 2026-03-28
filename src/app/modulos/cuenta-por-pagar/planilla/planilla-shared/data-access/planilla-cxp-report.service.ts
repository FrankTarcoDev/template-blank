import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '../../../../../shared/data-access/api-report.service';
import { urlReport } from '../../../../../shared/utils/general/url';
import { HttpParams } from '@angular/common/http';
import { DocumentosPendientesRequest } from '@cuentas-pagar/reportes/documentos-pendientes/model/documentos-pendientes-request';

const baseUrl = `${urlReport}/cliente`

@Injectable({
  providedIn: 'root'
})

export class PlanillaCxpReportService {

  private apiReport = inject(ApiReportService)

  printDetallePagarPDF(planilla: string) {
    const params = new HttpParams()
      .set('planilla', planilla)
    return this.apiReport.get(`${baseUrl}/eecc/detalle-pagar.pdf`, params)
  }

  printChequeVoucherPDF(libro: string, periodo: number, mes: number, asiento: number) {
    const params = new HttpParams()
      .set('libro', libro)
      .set('periodo', periodo)
      .set('mes', mes)
      .set('asiento', asiento)
    return this.apiReport.get(`${urlReport}/ctaporpagar/estadocuenta/reporte/chequevoucher/${libro}/${periodo}/${mes}/${asiento}/format-default.pdf`, params)
  }

  pagoProveedoresTxt(libro: string, periodo: number, mes: number, secuencia: number, codban: number, codmon: string, path: string) {
    const params = new HttpParams()
      .set('libro', libro)
      .set('periodo', periodo)
      .set('mes', mes)
      .set('secuencia', secuencia)
      .set('codban', codban)
      .set('codmon', codmon)
    return this.apiReport.get(`${urlReport}/${path}/txt`, params)
  }

  pagoProveedoresPdf(libro: string, periodo: number, mes: number, secuencia: number, codban: number, codmon: string, path: string) {
    const params = new HttpParams()
      .set('libro', libro)
      .set('periodo', periodo)
      .set('mes', mes)
      .set('secuencia', secuencia)
      .set('codban', codban)
      .set('codmon', codmon)
    return this.apiReport.get(`${urlReport}/${path}/pdf`, params)
  }

  printDocumentoPendientePDF(data: DocumentosPendientesRequest) {
    return this.apiReport.post(`${urlReport}/ctaporpagar/estadocuenta/documentospendiente/pdf`, data)
  }

  printDocumentoPendienteExcel(data: DocumentosPendientesRequest) {
    return this.apiReport.post(`${urlReport}/ctaporpagar/estadocuenta/estadocuenta/documentospendiente/excel.xlsx`, data)
  }

  printDocumentoPendienteCanceladosPDF(data: DocumentosPendientesRequest) {
    return this.apiReport.post(`${urlReport}/reportes/contabilidad/cxp-cancelaciones/pdf`, data)
  }

  printDocumentoPendienteCanceladosExcel(data: DocumentosPendientesRequest) {
    return this.apiReport.post(`${urlReport}/reportes/contabilidad/cxp-cancelaciones/excel.xlsx`, data)
  }

  printDocumentoPendienteFechaPDF(data: DocumentosPendientesRequest) {
    const params = new HttpParams()
      .set('fhasta', data.fhasta)
      .set('codcli', data.codpro)
      .set('tipdocs', data.tipDocs)
    return this.apiReport.get(`${urlReport}/reportes/cxp/documentos-pendientes-fecha/pdf`, params)
  }

  printDocumentoPendienteFechaExcel(data: DocumentosPendientesRequest) {
    const params = new HttpParams()
      .set('fhasta', data.fhasta)
      .set('codcli', data.codpro)
      .set('tipdocs', data.tipDocs)
    return this.apiReport.get(`${urlReport}/reportes/cxp/documentos-pendientes-fecha/excel`, params)
  }

  printDetraccionesExcel(periodo: number, mes: number, estadocuenta: string, estadosunat: string) {
    const params = new HttpParams()
      .set('periodo', periodo)
      .set('mes', mes)
      .set('swcancelada', estadocuenta)
      .set('swaceptada', estadosunat)
    return this.apiReport.get(`${urlReport}/detracciones/reporte/excel`, params)
  }
}