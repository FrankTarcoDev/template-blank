import { inject, Injectable } from '@angular/core';
import { DocumentosPendientesFiltro } from '../../consultas/documentos/models/documentos-pendientes-filtro';
import { DocumentosPendientesReportService } from '../../consultas/documentos/data-access/documentos-pendientes-report.service';
import { downloadDocument, errorImpresion } from 'shared-tsi';
import { AlertErrorService } from 'ng-components-tsi';
import { DocumentosCancelacionRequest, DocumentosPendientesFechaRequest, DocumentosPendientesRequest } from '@cuentas-cobrar/reportes/documentos-pendientes/model/documentos-pendientes-request';
import { CxcReportsService } from './cxc-reports.service';

@Injectable({
  providedIn: 'root'
})

export class DescargasCxcService {

  private documentosPendientesReportService = inject(DocumentosPendientesReportService)
  private alertErrorService = inject(AlertErrorService)
  private cxcReportsService = inject(CxcReportsService)

  downloadDocumentosPendientesExcel(sender: DocumentosPendientesFiltro, nombre: string) {
    this.documentosPendientesReportService.downloadDocumentosPendientesExcel(sender).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }
  downloadEstadoCuentaDocumentosPendientesExcel(sender: DocumentosPendientesRequest, nombre: string) {
    this.documentosPendientesReportService.downloadEstadoCuentaDocumentosPendientesExcel(sender).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }
  downloadDocumentosCanceladosExcel(sender: DocumentosCancelacionRequest, nombre: string) {
    this.documentosPendientesReportService.downloadDocumentosCanceladosExcel(sender).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }
  downloadDocumentosPendientesFechaExcel(sender: DocumentosPendientesFechaRequest, nombre: string) {
    this.documentosPendientesReportService.downloadDocumentosPendientesFechaExcel(sender).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }
  downloadPlanillaFormatoBCPExcel(libro: any,periodo: any, mes: any, secuencia: any,nombre: string) {
    this.cxcReportsService.downloadPlanillaFormatoBCPExcel(libro, periodo, mes, secuencia).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })

  }
  downloadEstadoCuentaPendientesExcel(codcli:string, solopendientes:boolean, incdocdes:boolean, ubica:string, nombre: string){
    this.documentosPendientesReportService.downloadEstadoCuentaPendientesExcel(codcli, solopendientes, incdocdes, ubica).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => this.alertErrorService.mostrarModalError('No se encontraron resultados.')
    })
  }
}
