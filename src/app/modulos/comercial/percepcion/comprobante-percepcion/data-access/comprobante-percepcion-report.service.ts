import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlReport } from '../../../../../shared/utils/general/url';
import { ApiReportService } from '../../../../../shared/data-access/api-report.service';

const baseUrl = `${urlReport}/percepcion`

@Injectable({
  providedIn: 'root'
})

export class ComprobantePercepcionReportService {

  private apiReport = inject(ApiReportService)

  printEstandarPDF(numint: number): Observable<Blob> {
    return this.apiReport.get(`${baseUrl}/${numint}/default`)
  }

  downloadEstandarPDF(numint: number): Observable<Blob> {
    return this.apiReport.get(`${baseUrl}/${numint}/default`)
  }
}