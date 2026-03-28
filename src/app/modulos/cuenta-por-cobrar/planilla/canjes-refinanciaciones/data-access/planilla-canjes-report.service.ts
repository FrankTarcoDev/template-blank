import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '../../../../../shared/data-access/api-report.service';
import { urlReport } from '../../../../../shared/utils/general/url';
import { HttpParams } from '@angular/common/http';

const baseUrl = `${urlReport}/dcta105`

@Injectable({
  providedIn: 'root'
})
export class PlanillaCanjesReportService {

  private apiReport = inject(ApiReportService)

  printLetraPDF(tipdoc:number, numdoc:number) {
    const params = new HttpParams()
    .set('tipdoc', tipdoc ?? '')
    .set('numdoc', numdoc ?? '')
    return this.apiReport.get(`${baseUrl}/impresion-letra/pdf`, params)
  }

  printPlanillaLetraPDF(libro:string, periodo:number, mes:number, asiento:number) {
    const params = new HttpParams()
    .set('libro', libro ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('secuencia', asiento ?? '')
    return this.apiReport.get(`${baseUrl}/impresion-letra-planilla/pdf`, params)
  }

  printEndosoPDF() {
    return this.apiReport.get(`${baseUrl}/impresion-endoso/pdf`)
  }
}
