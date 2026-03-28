import { inject, Injectable } from '@angular/core';
import { LibroDiarioReportService } from '../liibro-diario/data-access/libro-diario-report.service';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';
import { downloadDocument, errorImpresion } from 'shared-tsi';
import { AlertErrorService } from 'ng-components-tsi';
import { LibroMayorService } from '../libro-mayor/data-access/libro-mayor.service';
import { ContabilidadRegistroComprasReportService } from '../registro-compras/data-access/contabilidad-registro-compras-report.service';
import { downloadDocumentv2 } from '@shared/utils/general/utils-mover-update';
import { ContabilidadHonorariosReportService } from '../honorarios/data-access/contabilidad-honorarios-report.service';
import { ContabilidadReportesBalanceComprobacionReportService } from '../balance-comprobacion/data-access/contabilidad-reportes-balance-comprobacion-report.service';
import { ReportMovimientosRequest } from '../movimientos/models/report-movimientos.request';
import { ContabilidadReportesMovimientosService } from '../movimientos/data-access/contabilidad-reportes-movimientos.service';
import { ContabilidadReportesTipoGastoReportService } from '../tipo-gasto/data-access/contabilidad-reportes-tipo-gasto-report.service';
import { ReportTipoGastoRequest } from '../tipo-gasto/models/report-tipo-gasto.request';
import { ContabilidadReportesAnaliticaReportService } from '../analitica-cuentas/data-access/contabilidad-reportes-analitica-report.service';
import { ContabilidadReportesAcumuladoAnualReportService } from '../acumulado-anual/data-access/contabilidad-reportes-acumulado-anual-report.service';
import { ContabilidadReportesCajaBancoReportService } from '../caja-banco/data-access/contabilidad-reportes-caja-banco-report.service';
import { ContabilidadReportesGananciaPerdidaReportService } from '../tabulado-ganancia-perdida/data-access/contabilidad-reportes-ganancia-perdida-report.service';
import { ContabilidadReportesInventarioBalanceReportService } from '../libro-inventario-balance/data-access/contabilidad-reportes-inventario-balance-report.service';

@Injectable({
  providedIn: 'root'
})
export class DescargasReportesContabilidadService {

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
  private gananciaPerdidasReport = inject(ContabilidadReportesGananciaPerdidaReportService)
  private inventarioBalanceReport = inject(ContabilidadReportesInventarioBalanceReportService)

  private alertError = inject(AlertErrorService)

  downloadLibroDiario(periodo: number, mes: number, moneda: string, nombre: string = 'Libro diario.xlsx') {
    this.libroDiarioReport.printLibroDiario(periodo, mes, moneda, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadLibroDiarioSimplificado(periodo: number, mes: number, nombre: string = 'Libro diario simplificado.xlsx') {
    this.libroDiarioReport.downloadLibroDiarioSimplificado(periodo, mes).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadLibroDiarioSimplificadoCuentas(nombre: string = 'Libro_diario_simplificado_cuentas.xlsx') {
    this.libroDiarioReport.downloadLibroDiarioSimplificadoCuentas().subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // LIBRO MAYOR
  downloadLibroMayor(periodo: number, mes: number, moneda: string, nombre: string = 'Libro mayor.xlsx') {
    this.libroMayorService.printLibroMayor(periodo, mes, moneda, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // REGISTRO COMPRAS
  downloadRegistroComprasConsistencia(periodo: number, mes: number, asientoDesde: number, asientoHasta: number, nombre = 'Registro Compras Consistencia.xlsx') {
    this.registroComprasReport.printRegistroComprasConsistencia(periodo, mes, asientoDesde, asientoHasta, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadRegistroComprasDocumento(periodo: number, mes: number, nombre = 'Registro Compras Documento.xlsx') {
    this.registroComprasReport.printRegistroComprasDocumento(periodo, mes, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadRegistroComprasProveedor(periodo: number, mesDesde: number, mesHasta: number, codprov: string, nombre = 'Registro Compras Proveedor.xlsx') {
    this.registroComprasReport.downloadRegistroComprasProveedor(periodo, mesDesde, mesHasta, codprov).subscribe({
      next: (res: any) => {
        downloadDocumentv2(res, nombre)
      },
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadRegistroComprasAsiento(periodo: number, mes: number, nombre = 'Registro Compras Asiento.xlsx') {
    this.registroComprasReport.printRegistroComprasAsiento(periodo, mes, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadRegistroComprasDetracciones(periodo: number, mes: number, nombre = 'Registro Compras Detracciones.xlsx') {
    this.registroComprasReport.printRegistroComprasDetracciones(periodo, mes, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadRegistroComprasGuiaInternaRelacionadas(tipo:number, fdesde:string, fhasta:string, codprov:string, resumen:boolean, nombre = 'Registro Compras Guia Interna.xlsx') {
    this.registroComprasReport.printRegistroComprasGuiaInternaRelacionadas(tipo, fdesde, fhasta, codprov, resumen, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadRegistroComprasProyecto(periodo:number, mesDesde:number, mesHasta:number, proyec:string, desproyec:string, nombre = 'Registro Compras - Proyecto.xlsx') {
    this.registroComprasReport.printRegistroComprasProyecto(periodo, mesDesde, mesHasta, proyec, desproyec, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // HONORARIOS
  downloadRegistroHonorarios(periodo: number, mes: number, nombre = 'Registro Honorarios.xlsx') {
    this.honorariosReport.printRegistroHonorarios(periodo, mes, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadHonorariosPlamePs4(periodo: number, mes: number, nombre = 'PLAME_PS4_Honorarios.ps4') {
    this.honorariosReport.downloadHonorariosPlamePs4(periodo, mes).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadHonorariosPlame4ta(periodo: number, mes: number, nombre = 'PLAME_4TA_Honorarios.4ta') {
    this.honorariosReport.downloadHonorariosPlame4ta(periodo, mes).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // BALANCE COMPROBACIÓN
  downloadBalanceComprobacion317(periodo: number, mes: number, moneda:string, modo:number, nombre = 'Balance Comprobacion 317.xlsx') {
    this.balanceComprobacionReport.printBalanceComprobacion317(periodo, mes, moneda, modo, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadBalanceComprobacionAnual(periodo: number, moneda:string, modo:number, nombre = 'Balance Comprobacion Anual.xlsx') {
    this.balanceComprobacionReport.printBalanceComprobacionAnual(periodo, moneda, modo, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadBalanceComprobacionMensual(periodo: number, mes: number, moneda:string, modo:number, nombre = 'Balance Comprobacion Mensual.xlsx') {
    this.balanceComprobacionReport.printBalanceComprobacionMensual(periodo, mes, moneda, modo, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // MOVIMIENTOS
  downloadMovimientosCuenta(sender:ReportMovimientosRequest, nombre = 'Reporte movimientos por cuenta.xlsx') {
    this.movimientosReport.printMovimientosCuenta(sender, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadMovimientosCuentaResumido(sender:ReportMovimientosRequest, nombre = 'Reporte movimientos por cuenta resumido.xlsx') {
    this.movimientosReport.downloadMovimientosResumen(sender).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadMovimientosCuentaAcumulado(sender:ReportMovimientosRequest, nombre = 'Reporte movimientos por cuenta acumulado.xlsx') {
    this.movimientosReport.downloadMovimientosAcumulados(sender).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadMovimientosCuentaProyecto(sender:ReportMovimientosRequest, nombre = 'Reporte movimientos por cuenta y proyecto.xlsx') {
    this.movimientosReport.downloadMovimientosCuentaProyecto(sender).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // TIPO DE GASTO

  downloadTipoGastoCentroCosto(sender:ReportTipoGastoRequest, nombre = 'Gastos Generales por Centro de Costo.xlsx') {
    this.tipoGastoReport.printTipoGastoCentroCosto(sender, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadTipoGastoProyecto(periodo:number, mesDesde:number, mesHasta:number, moneda:string, desmon:string, codproy:string, nombre = 'Gastos Generales por Proyecto.xlsx') {
    this.tipoGastoReport.downloadTipoGastoProyecto(periodo, mesDesde, mesHasta, moneda, desmon, codproy).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }
  
  downloadTipoGastoProyectoEjecutado(periodo:number, mesDesde:number, mesHasta:number, moneda:string, codproy:string, resumen:boolean, nombre = 'Gastos Generales por Proyectos Presupuestado vs Ejecutado.xlsx') {
    this.tipoGastoReport.downloadTipoGastoProyectoEjecutado(periodo, mesDesde, mesHasta, moneda, codproy, resumen).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadTipoGastoSubcentroCosto(periodo: number, mesDesde:number, mesHasta:number, moneda:string, desmon: string, ccosto:string, desccosto:string, nombre = 'Gastos Generales por subcentro de costo.xlsx') {
    this.tipoGastoReport.downloadTipoGastoSubcentroCosto(periodo, mesDesde, mesHasta, moneda, desmon, ccosto, desccosto).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // ANALITICA
  downloadAnaliticaCuenta(periodo:number, mes:number, codtana:number, codtanaDesc:string, codigo:string, basado:number, cuenta:string, nombre = 'Reporte de analitica.xlsx') {
    this.analiticaReport.printAnaliticaCuenta(periodo, mes, codtana, codtanaDesc, codigo, basado, cuenta, TIPO_REPORT.EXCEL).subscribe({
      next: (res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // ACUMULADO ANUAL
  downloadAcumuladoAnualSaldoCuenta(periodo:number, nivel:number, moneda:string, desmon:string, nombre = 'Acumulado Anual saldos por cuenta.xlsx') {
    this.acumuladoAnualReport.printAcumuladoAnualSaldoCuenta(periodo, nivel, moneda, desmon, TIPO_REPORT.EXCEL).subscribe({
      next:(res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // CAJA Y BANCO
  downloadCajaBancoMovimientoEfectivo(periodo:number, mes:number, moneda:string, checkDetalleAsiento:boolean, nombre = 'Caja y Banco - Movimiento de Efectivo.xlsx') {
    this.cajaBancoReport.printMovimientoEfectivo(periodo, mes, moneda, checkDetalleAsiento, TIPO_REPORT.EXCEL).subscribe({
      next:(res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }
  
  downloadCajaBancoCuentaCorriente(periodo:number, mes:number, moneda:string, checkDetalleAsiento:boolean, nombre = 'Caja y Banco - Detalle cuenta corriente.xlsx') {
    this.cajaBancoReport.printCuentaCorriente(periodo, mes, moneda, checkDetalleAsiento, TIPO_REPORT.EXCEL).subscribe({
      next:(res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  //GANANCIA Y PERDIDAS
  downloadGananciaPerdidaFuncion(periodo:number, checkDetalleAsiento:boolean, modo:number, desModo:string, nombre = 'Tabulado Ganancia y Perdida - Funcion.xlsx') {
    this.gananciaPerdidasReport.downloadGananciaPerdidaFuncion(periodo, checkDetalleAsiento, modo, desModo).subscribe({
      next:(res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadGananciaPerdidaProyecto(periodo:number, checkDetalleAsiento:boolean, modo:number, desModo:string, nombre = 'Tabulado Ganancia y Perdida - Proyecto.xlsx') {
    this.gananciaPerdidasReport.downloadGananciaPerdidaProyecto(periodo, checkDetalleAsiento, modo, desModo).subscribe({
      next:(res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadGananciaPerdidaReferenciaContable(periodo:number, checkDetalleAsiento:boolean, modo:number, desModo:string, nombre = 'Tabulado Ganancia y Perdida - Referencia Contable.xlsx') {
    this.gananciaPerdidasReport.downloadGananciaPerdidaReferenciaContable(periodo, checkDetalleAsiento, modo, desModo).subscribe({
      next:(res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  // LIBRO INVENTARIO BALANCE
  downloadEstadoResultados(periodo:number, mes:number, proyec:string, ccosto:string, desccosto:string, sede:number, dessede:string, nombre = 'Libro Inventario Balance - Estado de Resultados.xlsx') {
    this.inventarioBalanceReport.printEstadoResultados(periodo, mes, proyec, ccosto, desccosto, sede, dessede, TIPO_REPORT.EXCEL).subscribe({
      next:(res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }

  downloadSituacionFinanciera(periodo:number, mes:number, proyec:string, nombre = 'Libro Inventario Balance - Situacion financiera.xlsx') {
    this.inventarioBalanceReport.printSituacionFinanciera(periodo, mes, proyec, TIPO_REPORT.EXCEL).subscribe({
      next:(res) => downloadDocument(res, nombre),
      error: (err) => { errorImpresion(err.error, result => this.alertError.open(result)) }
    })
  }
}