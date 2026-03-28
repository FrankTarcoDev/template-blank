import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlReport}/reportes/contabilidad/analitica-x-cuenta`

@Injectable({
  providedIn: 'root'
})
export class ContabilidadReportesAnaliticaReportService {

  private apiReport = inject(ApiReportService)

  printAnaliticaCuenta(periodo:number, mes:number, codtana:number, codtanaDesc:string, codigo:string, basado:number, cuenta:string, usecase: TIPO_REPORT) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_ANALITICA_CUENTA : API_MESSAGE.PRINT_ANALITICA_CUENTA
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('codtana', codtana ?? '')
    .set('codtanaDesc', codtanaDesc ?? '')
    .set('codigo', codigo || -1)
    .set('basado', basado ?? '')
    .set('cheakSaldo', 1)
    .set('cuenta', cuenta ?? '')
    return this.apiReport.get(`${baseUrl}/${modo}`, params, descri)
  }

}
