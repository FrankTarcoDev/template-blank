import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '../../../../../shared/data-access/api-report.service';
import { urlReport } from '../../../../../shared/utils/general/url';
import { HttpParams } from '@angular/common/http';
import { DocumentosPendientesFiltro } from '../models/documentos-pendientes-filtro';
import { EstadoCuentaFiltro } from '@comercial/shared/models/estado-cuenta-filtro.model';
import { DocumentosCancelacionRequest, DocumentosPendientesFechaRequest, DocumentosPendientesRequest } from '@cuentas-cobrar/reportes/documentos-pendientes/model/documentos-pendientes-request';
import { API_MESSAGE } from './api-message';

const urlReportesCtaCobrar = `${urlReport}/ctaporcobrar`

@Injectable({
  providedIn: 'root'
})
export class DocumentosPendientesReportService {

  private apiReport = inject(ApiReportService)

  printPendientesGarantiaPDF() {
    return this.apiReport.get(`${urlReportesCtaCobrar}/consultas/estadocuenta/pendientegarantia/pdf`,null, API_MESSAGE.PRINT_PENDIENTES_GARANTIA)
  }

  printPendientesGarantiaV2PDF(params: EstadoCuentaFiltro) {
    return this.apiReport.post(`${urlReport}/ctaporcobrar/consultas/estadocuenta/pendientegarantia/pdf`, params, null, API_MESSAGE.PRINT_PENDIENTES_GARANTIA_V2)
  }

  printPendientesRepresentanteLegalPDF() {
    return this.apiReport.get(`${urlReportesCtaCobrar}/consultas/estadocuenta/pendienterepresentante/pdf`, null, API_MESSAGE.PRINT_PENDIENTES_REPRESENTANTE_LEGAL)
  }

  printDocumentosCanceladosPDF(codcli: string, fdesde: string, fhasta: string, tipdocs: string, libros: string, orderby: number) {
    const params = new HttpParams()
      .set('codcli', codcli)
      .set('codven', '')
      .set('codsuc', '')
      .set('sucursalDesc', '')
      .set('fdesde', fdesde)
      .set('fhasta', fhasta)
      .set('tipdocs', tipdocs)
      .set('libros', libros)
      .set('orderby', orderby)
    return this.apiReport.get(`${urlReport}/reportes/cxc/cancelaciones/pdf`, params, API_MESSAGE.PRINT_DOCUMENTOS_CANCELADOS)
  }
  downloadDocumentosCanceladosExcel({ codcli, fdesde, fhasta, tipdocs, libros, orderby }:DocumentosCancelacionRequest) {
    const params = new HttpParams()
      .set('codcli', codcli)
      .set('fdesde', fdesde)
      .set('fhasta', fhasta)
      .set('tipdocs', tipdocs)
      .set('libros', libros)
      .set('orderby', orderby)
    return this.apiReport.get(`${urlReport}/reportes/cxc/cancelaciones/excel`, params, API_MESSAGE.DOWNLOAD_DOCUMENTOS_CANCELADOS_EXCEL)
  }

  printEstadoCuentaEECCPDF(codcli: string, garantia: boolean, letratercero: boolean) {
    const fullUrl = `${urlReport}/cliente/${codcli}/eecc.pdf`
    const params = new HttpParams()
      .set('garantia', garantia)
      .set('letratercero', letratercero)
    return this.apiReport.get(fullUrl, params, API_MESSAGE.PRINT_ESTADO_CUENTA_EECC)
  }

  downloadDocumentosPendientesExcel(sender: DocumentosPendientesFiltro) {
    const params = new HttpParams()
      .set('tipdoc', sender.tipdoc)
      .set('docume', sender.docume)
      .set('fdesde', sender.fdesde)
      .set('fhasta', sender.fhasta)
      .set('vdesde', sender.vdesde)
      .set('vhasta', sender.vhasta)
      .set('codcli', sender.codcli)
    return this.apiReport.get(`${urlReportesCtaCobrar}/consultas/documentos-pendientes/excel`, params, API_MESSAGE.DOWNLOAD_DOCUMENTOS_PENDIENTES_EXCEL)
  }
  downloadEstadoCuentaPendientesExcel(codcli:string, solopendientes:boolean, incdocdes:boolean, ubica:string){
    const params = new HttpParams()
      .set('codcli', codcli)
      .set('solopendientes', solopendientes)
      .set('incdocdes', incdocdes)
      .set('ubicaciones', ubica)
    return this.apiReport.get(`${urlReportesCtaCobrar}/consultas/estado-cuenta/${codcli}`, params, API_MESSAGE.DOWNLOAD_ESTADO_CUENTA_DOCUMENTOS_PENDIENTES_EXCEL)
  }
  printEstadoCuentaDocumentosPendientesPDF(params: DocumentosPendientesRequest) {
    return this.apiReport.post(`${urlReportesCtaCobrar}/consultas/estadocuenta/documentospendiente/pdf`, params, null, API_MESSAGE.PRINT_ESTADO_CUENTA_DOCUMENTOS_PENDIENTES)
  }
  printEstadoCuentaDocumentosPendientesV2PDF(params: DocumentosPendientesRequest) {
    return this.apiReport.post(`${urlReportesCtaCobrar}/consultas/estadocuenta/documentospendienteV2/pdf`, params, null, API_MESSAGE.PRINT_ESTADO_CUENTA_DOCUMENTOS_PENDIENTES_V2)
  }
  downloadEstadoCuentaDocumentosPendientesExcel(params: DocumentosPendientesRequest) {
    return this.apiReport.post(`${urlReportesCtaCobrar}/consultas/estadocuenta/documentospendiente/excel.xlsx`, params, null, API_MESSAGE.DOWNLOAD_ESTADO_CUENTA_DOCUMENTOS_PENDIENTES_EXCEL)
  }
  printDocumentosPendientesFechaPDF({fhasta, codcli, tipdocs, codalms}: DocumentosPendientesFechaRequest) {
    const params = new HttpParams()
      .set('fhasta', fhasta)
      .set('codcli', codcli)
      .set('tipdocs', tipdocs)
      .set('codalms', codalms)
    return this.apiReport.get(`${urlReport}/reportes/cxc/documentos-pendientes-fecha/pdf`, params, API_MESSAGE.PRINT_DOCUMENTOS_PENDIENTES_FECHA)
  }
  downloadDocumentosPendientesFechaExcel({fhasta, codcli, tipdocs, codalms}: DocumentosPendientesFechaRequest) {
    const params = new HttpParams()
      .set('fhasta', fhasta)
      .set('codcli', codcli)
      .set('tipdocs', tipdocs)
      .set('codalms', codalms)
    return this.apiReport.get(`${urlReport}/reportes/cxc/documentos-pendientes-fecha/excel`, params, API_MESSAGE.DOWNLOAD_DOCUMENTOS_PENDIENTES_FECHA_EXCEL)
  }
}
