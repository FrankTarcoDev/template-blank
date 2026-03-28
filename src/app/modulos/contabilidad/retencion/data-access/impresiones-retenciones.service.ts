import { inject, Injectable } from '@angular/core';
import { RetencionReportService } from './retencion-report.service';
import { AlertErrorService } from 'ng-components-tsi';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';
import { errorImpresion, printPDFv2 } from 'shared-tsi';

@Injectable({
  providedIn: 'root'
})
export class ImpresionesRetencionesService {

  private retencionReport = inject(RetencionReportService)
  private alertError = inject(AlertErrorService)

  printRegistrosProveedor(codpro: string, periodo: number, mdesde: number, mhasta: number) {
    this.retencionReport.printRetencionesProveedor(codpro, periodo, mdesde, mhasta, TIPO_REPORT.PDF).subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

  printRegistrosRegistro(codpro: string, periodo: number, mes: number) {
    this.retencionReport.printRetencionesRegistros(codpro, periodo, mes, TIPO_REPORT.PDF).subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

  printLibroRetenciones(periodo: number, mes: number) {
    this.retencionReport.printLibroRetenciones(periodo, mes).subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }
}
