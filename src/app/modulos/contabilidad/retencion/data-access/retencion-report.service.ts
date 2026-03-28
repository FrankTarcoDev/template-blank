import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlErp, urlReport } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';

const baseUrl = `${urlReport}/retencion`

@Injectable({
  providedIn: 'root'
})
export class RetencionReportService {

  private apiReport = inject(ApiReportService)

  printConstancia (numint:number) {
    const params = new HttpParams()
    .set('numint', numint ?? '')
    return this.apiReport.get(`${baseUrl}/formato-pdf/default`, params, API_MESSAGE.PRINT_CONSTANCIA)
  }

  printRetencionesProveedor(codpro:string, periodo:number, mdesde:number, mhasta:number, usecase:TIPO_REPORT){
    const modo = usecase === TIPO_REPORT.PDF ? '' : '/excel'
    const descri = usecase === TIPO_REPORT.PDF ? API_MESSAGE.PRINT_REPORTE_RETENCIONES_PROVEEDOR : API_MESSAGE.DOWNLOAD_REPORTE_RETENCIONES_PROVEEDOR
    const params = new HttpParams()
    .set('codpro', codpro ?? '')
    .set('periodo', periodo ?? '')
    .set('mdesde', mdesde ?? '')
    .set('mhasta', mhasta ?? '')
    return this.apiReport.get(`${baseUrl}/reporte/registros/prov${modo}`, params, descri)
  }

  printRetencionesRegistros(codpro:string, periodo:number, mes:number, usecase:TIPO_REPORT){
    const modo = usecase === TIPO_REPORT.PDF ? '' : '/excel'
    const descri = usecase === TIPO_REPORT.PDF ? API_MESSAGE.PRINT_REPORTE_RETENCIONES_REGISTRO : API_MESSAGE.DOWNLOAD_REPORTE_RETENCIONES_REGISTRO
    const params = new HttpParams()
    .set('codpro', codpro ?? '')
    .set('mes', mes ?? '')
    return this.apiReport.get(`${baseUrl}/reporte/${periodo}/regimen${modo}`, params, descri)
  }

  printLibroRetenciones(periodo:number, mes:number){
    const params = new HttpParams()
    .set('mes', mes ?? '')
    return this.apiReport.get(`${baseUrl}/reporte/${periodo}/libros`, params, API_MESSAGE.PRINT_REPORTE_LIBRO_RETENCIONES)
  }
}
