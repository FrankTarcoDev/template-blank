import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';

@Injectable({
  providedIn: 'root'
})
export class ComisionesReportService {
  readonly apiReport = inject(ApiReportService)
  
  printComision(id_periodo: number, resumen: boolean) {
    const params =  new HttpParams()
      .set('id_periodo', id_periodo)
      .set('resumen', resumen);
    return this.apiReport.get(`${urlReport}/pdf/comision`, params ,API_MESSAGE.PRINT_COMISION);
  }
}
