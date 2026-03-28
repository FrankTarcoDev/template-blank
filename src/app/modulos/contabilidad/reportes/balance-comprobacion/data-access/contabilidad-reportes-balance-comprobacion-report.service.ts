import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';
import { API_MESSAGE } from './api-message';
import { SesionService } from 'core-tsi';
import { HttpParams } from '@angular/common/http';
import { allMesesObj } from 'shared-tsi';

const baseUrl = `${urlReport}/balanceComprobacion`

@Injectable({
  providedIn: 'root'
})
export class ContabilidadReportesBalanceComprobacionReportService {

  private apiReport = inject(ApiReportService)
  private sesion = inject(SesionService)
  
  private get ruc () {
    return this.sesion.getRuc()
  }

  private get razonc () {
    return this.sesion.getValue('empresa', '')
  }

  printBalanceComprobacion317(periodo:number, mes:number, moneda:string, tipoReporte:number, usecase:TIPO_REPORT ) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_BALANCE_COMPROBACION_317_EXCEL : API_MESSAGE.PRINT_BALANCE_COMPROBACION_317_PDF
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('nombreMES', allMesesObj[mes] ?? '')
    .set('tipmon', moneda ?? '')
    .set('tipoReporte', tipoReporte ?? '')
    return this.apiReport.get(`${baseUrl}/download/${modo}BalanceComrpobacion`, params, descri)
  }

  printBalanceComprobacionAnual(periodo:number, moneda:string, tipoReporte:number, usecase:TIPO_REPORT ) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_BALANCE_COMPROBACION_ANUAL_EXCEL : API_MESSAGE.PRINT_BALANCE_COMPROBACION_ANUAL_PDF
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('periodo', periodo ?? '')
    .set('tipmon', moneda ?? '')
    .set('tipoReporte', tipoReporte ?? '')
    return this.apiReport.get(`${baseUrl}/download/${modo}BalanceComrpobacion/anual`, params, descri)
  }

  printBalanceComprobacionMensual(periodo:number, mes:number, moneda:string, tipoReporte:number, usecase:TIPO_REPORT ) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_BALANCE_COMPROBACION_ANUAL_EXCEL : API_MESSAGE.PRINT_BALANCE_COMPROBACION_ANUAL_PDF
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('nombreMES', allMesesObj[mes] ?? '')
    .set('tipmon', moneda ?? '')
    .set('tipoReporte', tipoReporte ?? '')
    return this.apiReport.get(`${baseUrl}/download/${modo}BalanceComprobacion/mensual`, params, descri)
  }

}
