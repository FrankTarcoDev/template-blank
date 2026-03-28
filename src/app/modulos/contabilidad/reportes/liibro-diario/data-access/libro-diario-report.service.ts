import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlErp, urlReport } from '@shared/utils/general/url';
import { SesionService } from 'core-tsi';
import { allMesesObj } from 'shared-tsi';
import { API_MESSAGE } from './api-message';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';

const baseUrl = `${urlReport}/reportes/contabilidad/libroDiario`
const baseResumen = `${urlReport}/reportes/contabilidad/resumen`
const baseConsistencia = `${urlReport}/reportes/contabilidad/consistencia`

@Injectable({
  providedIn: 'root'
})
export class LibroDiarioReportService {

  private apiReport = inject(ApiReportService)
  private sesion = inject(SesionService)

  private get ruc () {
    return this.sesion.getRuc()
  }

  private get razonc () {
    return this.sesion.getValue('empresa', '')
  }

  printLibroDiario(periodo:number, mes: number, moneda:string, usecase: TIPO_REPORT ) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_LIBRO_DIARIO_EXCEL : API_MESSAGE.PRINT_LIBRO_DIARIO_PDF
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('nombreMES', allMesesObj[mes] ?? '')
    .set('codmon', moneda ?? '')
    return this.apiReport.get(`${baseUrl}/librodiario/${modo}/v2`, params, descri)
  }

  downloadLibroDiarioSimplificado(periodo:number, mes: number) {
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('nombreMES', allMesesObj[mes] ?? '')
    return this.apiReport.get(`${baseUrl}/simplificado/excel`, params, API_MESSAGE.DOWNLOAD_LIBRO_DIARIO_SIMPLIFICADO_EXCEL)
  }

  downloadLibroDiarioSimplificadoCuentas() {
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    return this.apiReport.get(`${baseUrl}/simplificado/cuenta`, params, API_MESSAGE.DOWNLOAD_LIBRO_DIARIO_SIMPLIFICADO_CUENTAS_EXCEL)
  }
  
  printResumenLibroDiario(periodo:number, mes: number, libro:string, nombreLibro:string, tipoReporte:number ) {
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('nombreMES', allMesesObj[mes] ?? '')
    .set('libro', libro ?? '')
    .set('nombreLibro', nombreLibro ?? '')
    .set('tipoReporte', tipoReporte ?? '')
    return this.apiReport.get(`${baseResumen}/librodiario/pdf`, params, API_MESSAGE.PRINT_RESUMEN_LIBRO_DIARIO_PDF)
  }

  printConsistenciaLibro(periodo:number, mes: number, libroDesde:string, libroHasta:string, asientoDesde:number, asientoHasta:number ) {
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('nombreMES', allMesesObj[mes] ?? '')
    .set('libro1', libroDesde ?? '')
    .set('libro2', libroHasta ?? '')
    .set('asiento1', asientoDesde ?? '')
    .set('asiento2', asientoHasta ?? '')
    return this.apiReport.get(`${baseConsistencia}/libro/pdf`, params, API_MESSAGE.PRINT_CONSISTENCIA_LIBRO_PDF)
  }
}
