import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class TipoCambioReportService {

  private apiReport = inject(ApiReportService)

  printTipoCambioPDF(periodo: number, mes: number, moneda: string, nombreMoneda: string): Observable<Blob> {
    const params = new HttpParams()
      .set('periodo', periodo)
      .set('mes', mes)
      .set('moneda', moneda)
      .set('nombreMoneda', nombreMoneda)
    return this.apiReport.get(`${urlReport}/tcambio/pdf`, params)
  }
}
