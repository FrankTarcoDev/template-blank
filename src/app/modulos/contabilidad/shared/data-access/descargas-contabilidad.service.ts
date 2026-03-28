import { inject, Injectable } from '@angular/core';
import { AlertErrorService, AlertService } from 'ng-components-tsi';
import { downloadDocument, errorImpresion } from 'shared-tsi';
import { MantenerAsientoReportService } from '../../mantener-asiento/data-access/mantener-asiento-report.service';
import { firstValueFrom, map } from 'rxjs';
import { ConciliacionBancariaReportService } from '@contabilidad/conciliacion-bancaria/data-access/conciliacion-bancaria-report.service';
import { IConsultaConciliacion } from '@contabilidad/conciliacion-bancaria/models/IConsultaConciliacion';
import { RetencionReportService } from '@contabilidad/retencion/data-access/retencion-report.service';
import { ProvisionObligacionesReportService } from '@contabilidad/provision-obligaciones/data-access/provision-obligaciones-report.service';

@Injectable({
  providedIn: 'root'
})

export class DescargasContabilidadService {

  private alertError = inject(AlertErrorService)
  private mantenerAsientoReportService = inject(MantenerAsientoReportService)
  private conciliacionReportService = inject(ConciliacionBancariaReportService)
  private retencionReportService = inject(RetencionReportService)
  private provisionObligacionesReportService = inject(ProvisionObligacionesReportService)

  downloadFormatoAsientoExcelPromise(libro: string, periodo: number, mes: number, asiento: number) {
    return firstValueFrom(this.mantenerAsientoReportService.downloadAsientoExcel(libro, periodo, mes, asiento).pipe(
      map((blob: Blob) => {
        const file = new File([blob], 'archivo-asiento-contable.xlsx', { type: blob.type });
        return file
      })
    ))
  }

  downloadFormatoAsientoRRHHExcelPromise(tiptra: string, periodo: number, mes: number, opc: number) {
    return firstValueFrom(this.mantenerAsientoReportService.downloadAsientoPlanillaExcel(tiptra, periodo, mes, opc).pipe(
      map((blob: Blob) => {
        const file = new File([blob], 'archivo-asiento-contable-planilla.xlsx', { type: blob.type });
        return file
      })
    ))
  }

  downloadFormatoAsientoDepreciacionExcelPromise(periodo: number, mes: number) {
    return firstValueFrom(this.mantenerAsientoReportService.downloadAsientoDepreciacionExcel(periodo, mes).pipe(
      map((blob: Blob) => {
        const file = new File([blob], 'archivo-asiento-contable-depreciacion.xlsx', { type: blob.type });
        return file
      })
    ))
  }

  downloadFormatoAsientoExcel(libro: string, periodo: number, mes: number, asiento: number, title = 'Detalle del asiento.xlsx') {
    this.mantenerAsientoReportService.downloadAsientoExcel(libro, periodo, mes, asiento).subscribe({
      next: (res) => {
        downloadDocument(res, title)
      },
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

  downloadFormatoAsientoDesglozadoExcel(libro: string, periodo: number, mes: number, asiento: number, title = 'Detalle del asiento desglosado.xlsx') {
    this.mantenerAsientoReportService.downloadAsientoDesglozadoExcel(libro, periodo, mes, asiento).subscribe({
      next: (res) => {
        downloadDocument(res, title)
      },
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

  // CONCILIACION BANCARIA

  downloadConciliacionExcel(search: IConsultaConciliacion, title = 'Reporte de conciliación bancaria.xlsx') {
    this.conciliacionReportService.exportConciliacionBancaria(search).subscribe({
      next: (res) => downloadDocument(res, title),
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

  downloadMovementsUnregisteredExcel(search: IConsultaConciliacion, title = 'Reporte de movimientos no registrados por el banco.xlsx') {
    this.conciliacionReportService.exportMovementsUnregistered(search).subscribe({
      next: (res) => downloadDocument(res, title),
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

  downloadFormatBankOperations(title = 'Formato de importación operaciones bancarias.xlsx') {
    this.conciliacionReportService.exportFormatBankOperations().subscribe({
      next: (res) => downloadDocument(res, title),
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

  downloadFormatBankOperationsNoConciliadas(cuenta: string, periodo: number, mes: number, title = 'Reporte de operaciones no conciliadas.xls') {
    this.conciliacionReportService.exportFormatBankOperationsNoConciliadas(cuenta, periodo, mes).subscribe({
      next: (res) => downloadDocument(res, title),
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

  // RETENCION
  downloadConstanciaRetencionPDF(numint: number, title = 'Constancia de retención.pdf') {
    this.retencionReportService.printConstancia(numint).subscribe({
      next: (res) => downloadDocument(res, title),
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

  // PROVISION DE OBLIGACIONES
  downloadFormatoProvisionObligacionesExcel(title = 'Formato de importacion del detalle de la provisión de obligaciones.xlsx') {
    this.provisionObligacionesReportService.downloadFormatBlank().subscribe({
      next: (res) => downloadDocument(res, title),
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }
}
