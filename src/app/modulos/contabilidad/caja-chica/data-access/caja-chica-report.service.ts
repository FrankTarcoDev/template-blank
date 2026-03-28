import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '../../../../shared/data-access/api-report.service';
import { Observable } from 'rxjs';
import { HttpParams } from '@angular/common/http';
import { urlReport } from '../../../../shared/utils/general/url';
import { API_MESSAGE } from './api-message';

@Injectable({
  providedIn: 'root'
})
export class CajaChicaReportService {

  private apiReport = inject(ApiReportService)

  printCajaRendicionPDF(tipo:number, docume:number, usecase:number) {
    const mapImpresion = {
      1: '',
      2: '/rendicion'
    }
    const params = new HttpParams()
    .set('tipcaja', tipo ?? '')
    .set('doccaja', docume ?? '')
    return this.apiReport.get(`${urlReport}/contabilidad/caja-chica/reportes${mapImpresion[usecase]}/formato-caja-horizontal/pdf`, params, API_MESSAGE.PRINT_CAJA_CHICA )
  }
}
