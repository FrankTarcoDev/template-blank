import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlReport}/balance/reportes`

@Injectable({
  providedIn: 'root'
})
export class ContabilidadReportesInventarioImpresoReportService {

  private apiReport = inject(ApiReportService)

  printReporteImpreso(periodo: number, mes: number, codtana:number) {
    const descri = API_MESSAGE[`PRINT_LIBROS_INVENTARIO_IMPRESOS_${codtana}`] || 'Generando reporte de libro de inventario impresos en formato PDF.'
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('codtana', codtana ?? '')
    return this.apiReport.get(`${baseUrl}/formato-impreso.pdf`, params, descri);
  }

  printReporte12(periodo: number, mes: number) {
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    return this.apiReport.get(`${baseUrl}/formato312.pdf`, params, API_MESSAGE.PRINT_LIBROS_INVENTARIO_IMPRESOS_12);
  }

  printReporte14(periodo: number, mes: number) {
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    return this.apiReport.get(`${baseUrl}/formato314.pdf`, params, API_MESSAGE.PRINT_LIBROS_INVENTARIO_IMPRESOS_14);
  }

  printReporte41(periodo: number, mes: number) {
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    return this.apiReport.get(`${baseUrl}/formato341.pdf`, params, API_MESSAGE.PRINT_LIBROS_INVENTARIO_IMPRESOS_41);
  }

  printReporte42(periodo: number, mes: number) {
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    return this.apiReport.get(`${baseUrl}/formato342.pdf`, params, API_MESSAGE.PRINT_LIBROS_INVENTARIO_IMPRESOS_42);
  }
}
