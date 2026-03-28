import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '../../../../shared/data-access/api-report.service';
import { urlReport } from '../../../../shared/utils/general/url';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CxcReportsService {

  private apiReport = inject(ApiReportService)

  printPlanillaPDF(planilla: string) {
    const params = new HttpParams().set('planilla', planilla)
    return this.apiReport.get(`${urlReport}/cliente/eecc/detalle-cobrar.pdf`, params)
  }

  printConstanciaPDF(libro: string, periodo: number, mes: number, asiento: number) {
    const params = new HttpParams()
      .set('libro', libro ?? '')
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
      .set('secuencia', asiento ?? '')
    return this.apiReport.get(`${urlReport}/reportes/cxc/recibo-caja/pdf`, params)
  }
  downloadPlanillaFormatoBCPExcel(libro: any,periodo: any, mes: any, secuencia: any) {
      const params = new HttpParams()
      .set('libro', libro ?? '')
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
      .set('secuencia', secuencia ?? '')
    return this.apiReport.get(`${urlReport}/dcta-103/exporta-excel-formato-bcp`, params)
  }
}
