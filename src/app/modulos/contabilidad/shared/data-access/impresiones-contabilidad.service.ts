import { inject, Injectable } from '@angular/core';
import { printPDFv2 } from '../../../../adapters/impresion-adapter';
import { AlertErrorService, AlertService } from 'ng-components-tsi';
import { CajaChicaReportService } from '../../caja-chica/data-access/caja-chica-report.service';
import { MantenerAsientoReportService } from '@mantener-asiento/data-access/mantener-asiento-report.service';
import { errorImpresion } from 'shared-tsi';
import { ConciliacionBancariaReportService } from '@contabilidad/conciliacion-bancaria/data-access/conciliacion-bancaria-report.service';
import { IConsultaConciliacion } from '@contabilidad/conciliacion-bancaria/models/IConsultaConciliacion';
import { RetencionReportService } from '@contabilidad/retencion/data-access/retencion-report.service';
import { ProvisionObligacionesReportService } from '@contabilidad/provision-obligaciones/data-access/provision-obligaciones-report.service';

enum IMPRESIONES {
  CAJA_CHICA = 1,
  RENDICION = 2
}

@Injectable({
  providedIn: 'root'
})

export class ImpresionesContabilidadService {

  private cajaChicaReportService = inject(CajaChicaReportService)
  private mantenerAsientoReportService = inject(MantenerAsientoReportService)
  private alertError = inject(AlertErrorService)
  private conciliacionReportService = inject(ConciliacionBancariaReportService)
  private retencionReportService = inject(RetencionReportService)
  private provisionObligacionesReportService = inject(ProvisionObligacionesReportService)

  printAsientoContabilizadoPDF(libro: string, periodo: number, mes: number, asiento: number) {
    this.mantenerAsientoReportService.printAsientoContabilizadoPDF(libro, periodo, mes, asiento).subscribe({
      next: (res) => {
        printPDFv2(res)
      },
      error: (err) => {
        errorImpresion(err, result => this.alertError.mostrarModalError(result))
      }
    })
  }

  printAsientoProcesoPDF(libro: string, periodo: number, mes: number, asiento: number) {
    this.mantenerAsientoReportService.printAsientoProcesoPDF(libro, periodo, mes, asiento).subscribe({
      next: (res) => {
        printPDFv2(res)
      },
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

  printCajaRendicionPDF(tipo: number, docume: number) {
    const usecase = tipo != 605 ? IMPRESIONES.CAJA_CHICA : IMPRESIONES.RENDICION;
    this.cajaChicaReportService.printCajaRendicionPDF(tipo, docume, usecase).subscribe({
      next: (res) => {
        printPDFv2(res)
      },
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }


  // CONCILIACION BANCARIA
  printConciliacionBancariaPDF(search: IConsultaConciliacion) {
    this.conciliacionReportService.printConciliacionBancaria(search).subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

  printBankOperationsNoConciliadasPDF(search: IConsultaConciliacion) {
    this.conciliacionReportService.printBankOperationsNoConciliadas(search).subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

  printConstanciaRetencionPDF(numint: number) {
    this.retencionReportService.printConstancia(numint).subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

  // PROVISION OBLIGACIONES

  printPlanillaProvisionObligacionesPDF(libro: string, periodo: number, mes: number, asiento: number) {
    const planilla = `${libro}-${periodo}-${mes}-${asiento}`
    this.provisionObligacionesReportService.print(planilla).subscribe({
      next: (res) => printPDFv2(res),
      error: (err) => errorImpresion(err, result => this.alertError.mostrarModalError(result))
    })
  }

  /*
  imprimirDetalleCobrar(planilla:string) {
    this.asientoContableService.printDetalleCobrar(planilla).subscribe({
      next: (res) => {
        printPDFv2(res)
      },
      error: (err) => errorImpresion(err, result => this.alertService.showErrorAlert(result))
    })
  }


  imprimirConstanciaCobrar(libro:string, periodo:number, mes:number, asiento:number) {
    this.asientoContableService.printConstanciaCobrar(libro,periodo,mes,asiento).subscribe({
      next: (res) => {
        printPDFv2(res)
      },
      error: (err) => errorImpresion(err, result => this.alertService.showErrorAlert(result))
    })
  }
 */
}
