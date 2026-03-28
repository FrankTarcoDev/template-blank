import { inject, Injectable } from '@angular/core';
import { CxcReportsService } from './cxc-reports.service';
import { AlertErrorService } from 'ng-components-tsi';
import { errorImpresion, printPDF, printPDFv2 } from 'shared-tsi';
import { PlanillaCanjesReportService } from '../../planilla/canjes-refinanciaciones/data-access/planilla-canjes-report.service';
import { DocumentosPendientesReportService } from '../../consultas/documentos/data-access/documentos-pendientes-report.service';
import { EstadoCuentaFiltro } from '@comercial/shared/models/estado-cuenta-filtro.model';
import { DocumentosPendientesFechaRequest, DocumentosPendientesRequest } from '@cuentas-cobrar/reportes/documentos-pendientes/model/documentos-pendientes-request';

@Injectable({
  providedIn: 'root'
})

export class ImpresionesCxcService {

  private cxcReportService = inject(CxcReportsService)
  private planillaCanjesReportService = inject(PlanillaCanjesReportService)
  private documentosPendientesReportService = inject(DocumentosPendientesReportService)
  private alertErrorService = inject(AlertErrorService)

  printPlanillaPDF(planilla: string) {
    this.cxcReportService.printPlanillaPDF(planilla).subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printConstanciaPDF(libro: string, periodo: number, mes: number, asiento: number) {
    this.cxcReportService.printConstanciaPDF(libro, periodo, mes, asiento).subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printLetraPDF(tipdoc: number, numdoc: number) {
    this.planillaCanjesReportService.printLetraPDF(tipdoc, numdoc).subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printPlanillaLetraPDF(libro: string, periodo: number, mes: number, asiento: number) {
    this.planillaCanjesReportService.printPlanillaLetraPDF(libro, periodo, mes, asiento).subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printEndosoPDF() {
    this.planillaCanjesReportService.printEndosoPDF().subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printPendientesRepresentanteLegalPDF() {
    this.documentosPendientesReportService.printPendientesRepresentanteLegalPDF().subscribe({
      next: (res) => printPDF(res),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printDocumentosCanceladosPDF(codcli: string, fdesde: string, fhasta: string, tipdocs: string, libros: string, orderby: number) {
    this.documentosPendientesReportService.printDocumentosCanceladosPDF(codcli, fdesde, fhasta, tipdocs, libros, orderby).subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printPendientesGarantiaPDF() {
    this.documentosPendientesReportService.printPendientesGarantiaPDF().subscribe({
      next: (res) => printPDF(res),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printPendientesGarantiaV2PDF(params: EstadoCuentaFiltro) {
    this.documentosPendientesReportService.printPendientesGarantiaV2PDF(params).subscribe({
      next: (res) => {
         if (res instanceof Blob && res.size > 0) {
          printPDFv2(res)
        } else {
          this.alertErrorService.mostrarModalError('No se encontraron resultados.')
        }
      },
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printEstadoCuentaEECCPDF(codcli: string, garantia: boolean, letratercero: boolean) {
    this.documentosPendientesReportService.printEstadoCuentaEECCPDF(codcli, garantia, letratercero).subscribe({
      next: (res) => printPDF(res),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printEstadoCuentaDocumentosPendientesPDF(params: DocumentosPendientesRequest) {
    this.documentosPendientesReportService.printEstadoCuentaDocumentosPendientesPDF(params).subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }
  printEstadoCuentaDocumentosPendientesV2PDF(params: DocumentosPendientesRequest) {
    this.documentosPendientesReportService.printEstadoCuentaDocumentosPendientesV2PDF(params).subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }
  printDocumentosPendientesFechaPDF(params: DocumentosPendientesFechaRequest) {
    this.documentosPendientesReportService.printDocumentosPendientesFechaPDF(params).subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }
}
