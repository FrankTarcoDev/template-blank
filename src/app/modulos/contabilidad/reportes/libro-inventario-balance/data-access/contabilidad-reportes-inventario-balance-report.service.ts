import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';
import { API_MESSAGE } from './api-message';
import { HttpParams } from '@angular/common/http';

const baseUrl = `${urlReport}/balance/reportes`

@Injectable({
  providedIn: 'root'
})
export class ContabilidadReportesInventarioBalanceReportService {

  private apiReport = inject(ApiReportService)

  printEstadoResultados (periodo:number, mes:number, proyec:string, ccosto:string, desccosto: string, sede:number, dessede:string, usecase:TIPO_REPORT) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'xlsx' : 'pdf'
    const decri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_LIBRO_INVENTARIO_BALANCE_ESTADO_RESULTADOS : API_MESSAGE.PRINT_LIBRO_INVENTARIO_BALANCE_ESTADO_RESULTADOS
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('meshas', mes ?? '')
    .set('proyec', proyec ?? '')
    .set('ccosto', ccosto ?? '')
    .set('desccosto', desccosto ?? '')
    .set('sede', sede ?? '')
    .set('dessede', dessede ?? '')
    return this.apiReport.get(`${baseUrl}/formato320.${modo}`, params, decri)
  }

  printSituacionFinanciera (periodo:number, mes:number, proyec:string, usecase:TIPO_REPORT) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'xlsx' : 'pdf'
    const decri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_LIBRO_INVENTARIO_BALANCE_SITUACION_FINANCIERA : API_MESSAGE.PRINT_LIBRO_INVENTARIO_BALANCE_SITUACION_FINANCIERA
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('meshas', mes ?? '')
    .set('proyec', proyec ?? '')
    return this.apiReport.get(`${baseUrl}/balance/general.${modo}`, params, decri)
  }

}
