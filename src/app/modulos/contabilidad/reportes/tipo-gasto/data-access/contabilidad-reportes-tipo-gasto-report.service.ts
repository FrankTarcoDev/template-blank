import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';
import { ReportTipoGastoRequest } from '../models/report-tipo-gasto.request';
import { API_MESSAGE } from './api-message';
import { SesionService } from 'core-tsi';
import { HttpParams } from '@angular/common/http';
import { allMesesObj } from 'shared-tsi';

const baseUrl = `${urlReport}/reportes/contabilidad/TipoGasto`

@Injectable({
  providedIn: 'root'
})
export class ContabilidadReportesTipoGastoReportService {

  private apiReport = inject(ApiReportService)
  private sesion = inject(SesionService)

  private get ruc () {
    return this.sesion.getRuc()
  }

  private get razonc () {
    return this.sesion.getValue('empresa', '')
  }

  printTipoGastoCentroCosto(sender: ReportTipoGastoRequest, usecase: TIPO_REPORT) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_TIPO_GASTO_CENTRO_COSTO : API_MESSAGE.PRINT_TIPO_GASTO_CENTRO_COSTO
    const sendReport = { ...sender, razonc: this.razonc, ruc: this.ruc }
    return this.apiReport.post(`${baseUrl}/ccosto/${modo}`, sendReport, null, descri)
  }

  downloadTipoGastoProyecto(periodo: number, mesDesde:number, mesHasta:number, moneda:string, desmon: string, codproy:string) {
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes1', mesDesde ?? '')
    .set('mes2', mesHasta ?? '')
    .set('codMon', moneda ?? '')
    .set('nombreMoneda', desmon ?? '')
    .set('codproy', codproy ?? '')
    .set('razonc', this.razonc)
    .set('ruc', this.ruc)
    return this.apiReport.get(`${baseUrl}/proyecto/excel`, params, API_MESSAGE.DOWNLOAD_TIPO_GASTO_PROYECTO)
  }

  downloadTipoGastoProyectoEjecutado(periodo: number, mesDesde:number, mesHasta:number, moneda:string, codproy:string, resumen:boolean) {
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes1', mesDesde ?? '')
    .set('mes2', mesHasta ?? '')
    .set('codMon', moneda ?? '')
    .set('codproy', codproy ?? '')
    .set('resumen', resumen ?? '')
    .set('razonc', this.razonc)
    .set('ruc', this.ruc)
    return this.apiReport.get(`${baseUrl}/proyecto-ejecutado/excel`, params, API_MESSAGE.DOWNLOAD_TIPO_GASTO_PROYECTO_EJECUTADO)
  }

  downloadTipoGastoSubcentroCosto(periodo: number, mesDesde:number, mesHasta:number, moneda:string, desmon: string, ccosto:string, desccosto:string) {
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('nombreMes1', allMesesObj[mesDesde] ?? '')
    .set('nombreMes2', allMesesObj[mesHasta] ?? '')
    .set('ccosto', ccosto ?? '')
    .set('desCcosto', desccosto ?? '')
    .set('moneda', moneda ?? '')
    .set('nombreMoneda', desmon ?? '')
    .set('periodoMes1', `${periodo}${mesDesde?.toString().padStart(2,'0')}`)
    .set('periodoMes2', `${periodo}${mesHasta?.toString().padStart(2,'0')}`)
    .set('razonc', this.razonc)
    .set('ruc', this.ruc)
    return this.apiReport.get(`${baseUrl}/subcentrocosto/excel`, params, API_MESSAGE.DOWNLOAD_TIPO_GASTO_SUBCENTRO_COSTO)
  }

}
