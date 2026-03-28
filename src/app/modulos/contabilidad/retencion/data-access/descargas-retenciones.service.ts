import { inject, Injectable } from '@angular/core';
import { RetencionReportService } from './retencion-report.service';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';
import { downloadDocument, errorImpresion } from 'shared-tsi';
import { AlertErrorService } from 'ng-components-tsi';

@Injectable({
  providedIn: 'root'
})
export class DescargasRetencionesService {

  private retencionReport = inject(RetencionReportService)
  private alertError = inject(AlertErrorService)

  downloadRegistrosProveedor(codpro: string, periodo: number, mdesde: number, mhasta: number, title = 'Reporte de retenciones por proveedor.xlsx') {
    this.retencionReport.printRetencionesProveedor(codpro, periodo, mdesde, mhasta, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, title),
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

  downloadRegistrosRegistro(codpro: string, periodo: number, mes: number, title = 'Reporte de registro de retenciones.xlsx') {
    this.retencionReport.printRetencionesRegistros(codpro, periodo, mes, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, title),
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

}
