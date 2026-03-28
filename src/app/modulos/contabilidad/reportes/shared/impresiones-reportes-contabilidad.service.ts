import { inject, Injectable } from '@angular/core';
import { LibroDiarioReportService } from '../liibro-diario/data-access/libro-diario-report.service';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';
import { errorImpresion, printPDF, printPDFv2 } from 'shared-tsi';
import { AlertErrorService } from 'ng-components-tsi';
import { LibroMayorService } from '../libro-mayor/data-access/libro-mayor.service';
import { ContabilidadRegistroComprasReportService } from '../registro-compras/data-access/contabilidad-registro-compras-report.service';
import { ContabilidadHonorariosReportService } from '../honorarios/data-access/contabilidad-honorarios-report.service';
import { ContabilidadReportesBalanceComprobacionReportService } from '../balance-comprobacion/data-access/contabilidad-reportes-balance-comprobacion-report.service';
import { ContabilidadReportesMovimientosService } from '../movimientos/data-access/contabilidad-reportes-movimientos.service';
import { ReportMovimientosRequest } from '../movimientos/models/report-movimientos.request';
import { ContabilidadReportesTipoGastoReportService } from '../tipo-gasto/data-access/contabilidad-reportes-tipo-gasto-report.service';
import { ReportTipoGastoRequest } from '../tipo-gasto/models/report-tipo-gasto.request';
import { ContabilidadReportesAnaliticaReportService } from '../analitica-cuentas/data-access/contabilidad-reportes-analitica-report.service';
import { ContabilidadReportesAcumuladoAnualReportService } from '../acumulado-anual/data-access/contabilidad-reportes-acumulado-anual-report.service';
import { ContabilidadReportesCajaBancoReportService } from '../caja-banco/data-access/contabilidad-reportes-caja-banco-report.service';
import { ContabilidadReportesInventarioBalanceReportService } from '../libro-inventario-balance/data-access/contabilidad-reportes-inventario-balance-report.service';
import { ContabilidadReportesInventarioImpresoReportService } from '../libro-inventario-impreso/data-access/contabilidad-reportes-inventario-impreso-report.service';
import { catchError, EMPTY, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ImpresionesReportesContabilidadService {

  private libroDiarioReport = inject(LibroDiarioReportService)
  private libroMayorService = inject(LibroMayorService)
  private registroComprasReport = inject(ContabilidadRegistroComprasReportService)
  private honorariosReport = inject(ContabilidadHonorariosReportService)
  private balanceComprobacionReport = inject(ContabilidadReportesBalanceComprobacionReportService)
  private movimientosReport = inject(ContabilidadReportesMovimientosService)
  private tipoGastoReport = inject(ContabilidadReportesTipoGastoReportService)
  private analiticaReport = inject(ContabilidadReportesAnaliticaReportService)
  private acumuladoAnualReport = inject(ContabilidadReportesAcumuladoAnualReportService)
  private cajaBancoReport = inject(ContabilidadReportesCajaBancoReportService)
  private inventarioBalanceReport = inject(ContabilidadReportesInventarioBalanceReportService)
  private inventarioImpresoReport = inject(ContabilidadReportesInventarioImpresoReportService)

  private alertError = inject(AlertErrorService)

  printLibroDiario(periodo:number, mes: number, moneda:string ) {
    this.libroDiarioReport.printLibroDiario(periodo, mes, moneda, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }
  
  printLibroDiarioResumen(periodo:number, mes: number, libro:string, nombreLibro:string, tipoReporte:number ) {
    this.libroDiarioReport.printResumenLibroDiario(periodo, mes, libro, nombreLibro, tipoReporte).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printLibroDiarioConsistencia(periodo:number, mes: number, libroDesde:string, libroHasta:string, asientoDesde:number, asientoHasta:number ) {
    this.libroDiarioReport.printConsistenciaLibro(periodo, mes, libroDesde, libroHasta, asientoDesde, asientoHasta).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // LIBRO MAYOR
  printLibroMayor(periodo:number, mes: number, moneda:string ) {
    this.libroMayorService.printLibroMayor(periodo, mes, moneda, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // REGISTRO COMPRAS
  printRegistroComprasConsistencia(periodo:number, mes: number, asientoDesde:number, asientoHasta:number ) {
    this.registroComprasReport.printRegistroComprasConsistencia(periodo, mes, asientoDesde, asientoHasta, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printRegistroComprasDocumento(periodo:number, mes: number ) {
    this.registroComprasReport.printRegistroComprasDocumento(periodo, mes, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printRegistroComprasProveedor(periodo:number, mesDesde: number, mesHasta:number, codprov:string ) {
    this.registroComprasReport.printRegistroComprasProveedor(periodo, mesDesde, mesHasta, codprov).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printRegistroComprasAsiento(periodo:number, mes: number ) {
    this.registroComprasReport.printRegistroComprasAsiento(periodo, mes, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printRegistroComprasDetracciones(periodo:number, mes: number ) {
    this.registroComprasReport.printRegistroComprasDetracciones(periodo, mes, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printRegistroComprasGuiaInternaRelacionadas(tipo:number, fdesde:string, fhasta:string, codprov:string, resumen:boolean ) {
    this.registroComprasReport.printRegistroComprasGuiaInternaRelacionadas(tipo, fdesde, fhasta, codprov, resumen, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }
  
  printRegistroComprasProyecto(periodo:number, mesDesde: number, mesHasta:number, codproy:string, desproyec:string ) {
    this.registroComprasReport.printRegistroComprasProyecto(periodo, mesDesde, mesHasta, codproy, desproyec, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printRegistroComprasSireRelacionadas(tipo:number, fdesde:string, fhasta:string, codprov:string ) {
    this.registroComprasReport.printRegistroComprasSireRelacionadas(tipo, fdesde, fhasta, codprov).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  //HONORARIOS
  printRegistroHonorarios(periodo:number, mes: number ) {
    this.honorariosReport.printRegistroHonorarios(periodo, mes, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printRegistroHonorariosProveedor(periodo:number, mesDesde: number, mesHasta:number, codprov:string) {
    this.honorariosReport.printHonorariosProveedor(periodo, mesDesde, mesHasta, codprov).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // BALANCE COMPROBACION

  printBalanceComprobacion317(periodo:number, mes: number, moneda:string, modo:number ) {
    this.balanceComprobacionReport.printBalanceComprobacion317(periodo, mes, moneda, modo, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printBalanceComprobacionAnual(periodo:number, moneda:string, modo:number ) {
    this.balanceComprobacionReport.printBalanceComprobacionAnual(periodo, moneda, modo, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }
  printBalanceComprobacionMensual(periodo:number, mes: number, moneda:string, modo:number ) {
    this.balanceComprobacionReport.printBalanceComprobacionMensual(periodo, mes, moneda, modo, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // MOVIMIENTOS
  printMovimientosCentroCosto(periodo: number, mes: number, ccosto: string, desccosto:string) {
    this.movimientosReport.printMovimientosCentroCosto(periodo, mes, ccosto, desccosto).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printMovimientosCuentas(sender:ReportMovimientosRequest) {
    this.movimientosReport.printMovimientosCuenta(sender,TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // TIPO DE GASTO
  printTipoGastoCentroCosto(sender:ReportTipoGastoRequest) {
    this.tipoGastoReport.printTipoGastoCentroCosto(sender,TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // ANALITICA
  printAnaliticaCuenta(periodo:number, mes:number, codtana:number, codtanaDesc:string, codigo:string, basado:number, cuenta:string) {
    return this.analiticaReport.printAnaliticaCuenta(periodo, mes, codtana, codtanaDesc, codigo, basado, cuenta, TIPO_REPORT.PDF).pipe(
      tap(res => printPDFv2(res)),
      catchError(err => {
        errorImpresion(err.error, result => this.alertError.open(result))
        return EMPTY
      })
    )
  }

  // ACUMULADO ANUAL
  printAcumuladoAnualSaldoCuenta(periodo:number, nivel:number, moneda:string, desmon:string) {
    this.acumuladoAnualReport.printAcumuladoAnualSaldoCuenta(periodo, nivel, moneda, desmon, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // CAJA Y BANCO
  printCajaBancoMovimientoEfectivo(periodo:number, mes:number, moneda:string, checkDetalleAsiento:boolean) {
    this.cajaBancoReport.printMovimientoEfectivo(periodo, mes, moneda, checkDetalleAsiento, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printCajaBancoCuentaCorriente(periodo:number, mes:number, moneda:string, checkDetalleAsiento:boolean) {
    this.cajaBancoReport.printCuentaCorriente(periodo, mes, moneda, checkDetalleAsiento, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printCajaBancoPorFecha(cuenta:string, fecha:string) {
    this.cajaBancoReport.printPorFecha(cuenta, fecha).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // LIBRO INVENTARIO BALANCE
  
  printEstadoResultados(periodo:number, mes:number, proyec:string, ccosto:string, desccosto:string, sede:number, dessede:string ) {
    this.inventarioBalanceReport.printEstadoResultados(periodo, mes, proyec, ccosto, desccosto, sede, dessede, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }
  
  printSituacionFinanciera(periodo:number, mes:number, proyec:string ) {
    this.inventarioBalanceReport.printSituacionFinanciera(periodo, mes, proyec, TIPO_REPORT.PDF).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // LIBRO INVENTARIO IMPRESO

  printReporteImpreso(periodo: number, mes: number, codtana:number) {
    this.inventarioImpresoReport.printReporteImpreso(periodo, mes, codtana).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printReporte12(periodo: number, mes: number) {
    this.inventarioImpresoReport.printReporte12(periodo, mes).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printReporte14(periodo: number, mes: number) {
    this.inventarioImpresoReport.printReporte14(periodo, mes).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printReporte41(periodo: number, mes: number) {
    this.inventarioImpresoReport.printReporte41(periodo, mes).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  printReporte42(periodo: number, mes: number) {
    this.inventarioImpresoReport.printReporte42(periodo, mes).subscribe({
      next:(res) => printPDFv2(res),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }
}
