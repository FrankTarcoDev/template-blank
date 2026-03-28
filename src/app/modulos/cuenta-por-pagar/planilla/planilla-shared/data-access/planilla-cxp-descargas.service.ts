import { inject, Injectable } from '@angular/core';
import { PlanillaCxpReportService } from './planilla-cxp-report.service';
import { downloadDocument, errorImpresion } from 'shared-tsi';
import { AlertErrorService } from 'ng-components-tsi';
import { DocumentosPendientesRequest } from '@cuentas-pagar/reportes/documentos-pendientes/model/documentos-pendientes-request';

@Injectable({
  providedIn: 'root'
})

export class PlanillaCxpDescargasService {

  private planillaCxpReportService = inject(PlanillaCxpReportService)
  private alertErrorService = inject(AlertErrorService)

  printDocumentoPendienteExcel(data: DocumentosPendientesRequest, nombre: string) {
    this.planillaCxpReportService.printDocumentoPendienteExcel(data).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printDocumentoPendienteCanceladosExcel(data: DocumentosPendientesRequest, nombre: string) {
    this.planillaCxpReportService.printDocumentoPendienteCanceladosExcel(data).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printDocumentoPendienteFechaExcel(data: DocumentosPendientesRequest, nombre: string) {
    this.planillaCxpReportService.printDocumentoPendienteFechaExcel(data).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => {
        errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
      }
    })
  }

  printDetraccionesExcel(periodo: number, mes: number, estadocuenta: string, estadosunat: string, nombre: string) {
    this.planillaCxpReportService.printDetraccionesExcel(periodo, mes, estadocuenta, estadosunat).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => {
        errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
      }
    })
  }
}