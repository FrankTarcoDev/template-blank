import { inject, Injectable } from '@angular/core';
import { PlanillaCxpReportService } from './planilla-cxp-report.service';
import { downloadDocument, errorImpresion, printPDFv2 } from 'shared-tsi';
import { AlertErrorService } from 'ng-components-tsi';
import { catchError, forkJoin, of } from 'rxjs';
import { mostrarMensajeErrorEspecifico, mostrarMensajeErrorGeneral } from '../utils/mensaje-pago-proveedor';
import { CuentaPagarResponse } from '../models/cuenta-pagar-response.model';
import { DocumentosPendientesRequest } from '@cuentas-pagar/reportes/documentos-pendientes/model/documentos-pendientes-request';
import { keyCxp } from '../utils/constantes';

@Injectable({
  providedIn: 'root'
})

export class PlanillaCxpImpresionesService {

  private planillaCxpReportService = inject(PlanillaCxpReportService)
  private alertErrorService = inject(AlertErrorService)

  printDetallePagarPDF(planilla: string) {
    this.planillaCxpReportService.printDetallePagarPDF(planilla).subscribe({
      next: (res) => {
        printPDFv2(res)
      },
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printChequeVoucherPDF(libro: string, periodo: number, mes: number, asiento: number) {
    this.planillaCxpReportService.printChequeVoucherPDF(libro, periodo, mes, asiento).subscribe({
      next: (res) => {
        printPDFv2(res)
      },
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printPagoProveedor(data: CuentaPagarResponse, codban: number, key: keyCxp) {
    const { libro, periodo, mes, secuencia, tipmon } = data
    const path = key === keyCxp.PLANILLA_PAGO ? 'pago-proveedores' : 'pago-proveedores/doc-varios'
    forkJoin({
      pdf: this.planillaCxpReportService.pagoProveedoresPdf(libro, periodo, mes, secuencia, codban, tipmon, path),
      txt: this.planillaCxpReportService.pagoProveedoresTxt(libro, periodo, mes, secuencia, codban, tipmon, path),
    }).pipe(catchError(() => of(null))).subscribe({
      next: ({ pdf, txt }) => {
        const falloPDF = !pdf || pdf.size === 0;
        const falloTXT = !txt || txt.size === 0;

        if (!falloPDF) {
          printPDFv2(pdf)
        }
        if (!falloTXT) {
          downloadDocument(txt, 'Pago-proveedores.txt');
        }

        if (falloPDF && falloTXT) {
          this.alertErrorService.mostrarModalError(mostrarMensajeErrorGeneral(data, codban))
        } else if (falloPDF) {
          this.alertErrorService.mostrarModalError(mostrarMensajeErrorEspecifico('PDF', data, codban))
        } else if (falloTXT) {

          this.alertErrorService.mostrarModalError(mostrarMensajeErrorEspecifico('TXT', data, codban))
        }
      }
    })
  }

  printDocumentoPendientePDF(data: DocumentosPendientesRequest) {
    this.planillaCxpReportService.printDocumentoPendientePDF(data).subscribe({
      next: (res) => {
        printPDFv2(res)
      },
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printDocumentoPendienteCanceladosPDF(data: DocumentosPendientesRequest) {
    this.planillaCxpReportService.printDocumentoPendienteCanceladosPDF(data).subscribe({
      next: (res) => {
        printPDFv2(res)
      },
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }

  printDocumentoPendienteFechaPDF(data: DocumentosPendientesRequest) {
    this.planillaCxpReportService.printDocumentoPendienteFechaPDF(data).subscribe({
      next: (res) => {
        printPDFv2(res)
      },
      error: (err) => errorImpresion(err, result => this.alertErrorService.mostrarModalError(result))
    })
  }
}