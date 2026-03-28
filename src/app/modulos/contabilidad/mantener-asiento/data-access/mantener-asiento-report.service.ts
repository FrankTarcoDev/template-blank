import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '../../../../shared/data-access/api-report.service';
import { HttpParams } from '@angular/common/http';
import { urlReport, urlExport } from '../../../../shared/utils/general/url';
import { generatePlanilla } from 'shared-tsi';
import { firstValueFrom } from 'rxjs';
import { ApiService } from '@shared/data-access/api.service';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlReport}/asiento-contable`
const baseExportacion = `${urlExport}/exportacionFormato`
const baseExportacionAsiento = `${urlExport}/asiento`
const baseImportacion = `${urlExport}/importaExcel`
@Injectable({
  providedIn: 'root'
})

export class MantenerAsientoReportService {

  private apiReport = inject(ApiReportService)
  private api = inject(ApiService)

  printAsientoContabilizadoPDF(libro: string, periodo: number, mes: number, asiento: number) {
    const params = new HttpParams()
      .set('libro', libro)
      .set('periodo', periodo)
      .set('mes', mes)
      .set('asiento', asiento)
    return this.apiReport.get(`${baseUrl}/reporte/contabilizado/${libro}/${periodo}/${mes}/${asiento}/format-default.pdf`, params, API_MESSAGE.PRINT_ASIENTO_CONTABILIZADO)
  }

  printAsientoProcesoPDF(libro: string, periodo: number, mes: number, asiento: number) {
    const params = new HttpParams()
      .set('libro', libro)
      .set('periodo', periodo)
      .set('mes', mes)
      .set('asiento', asiento)
    return this.apiReport.get(`${baseUrl}/reporte/contabilizado/${libro}/${periodo}/${mes}/${asiento}/asiento-proceso.pdf`, params, API_MESSAGE.PRINT_ASIENTO_PROCESO)
  }

  downloadAsientoExcel(libro: string, periodo: number, mes: number, asiento: number) {
    let params = new HttpParams()
    if(asiento) {
      params = params.set('planilla', generatePlanilla({ libro, periodo, mes, asiento }))
    }
    return this.apiReport.get(`${baseExportacion}/download-formato-detalle-asiento-estandar`, params, API_MESSAGE.DOWNLOAD_ASIENTO_EXCEL)
  }

  downloadAsientoPlanillaExcel(tiptra: string, periodo: number, mes: number, opc: number) {
    let params = new HttpParams()
    .set('tiptra', tiptra ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('opc', opc ?? '')
    return this.apiReport.get(`${baseExportacionAsiento}/exportar`, params, API_MESSAGE.DOWNLOAD_ASIENTO_EXCEL_PLANILLA)
  }

  downloadAsientoDepreciacionExcel(periodo:number, mes:number) {
    let params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    return this.apiReport.get(`${baseExportacionAsiento}/exportar-asiento-depreciacion`, params, API_MESSAGE.DOWNLOAD_ASIENTO_EXCEL_DEPRECIACION)
  }

  downloadAsientoDesglozadoExcel(libro: string, periodo: number, mes: number, asiento: number) {
    let params = new HttpParams()
    if(asiento) {
      params = params.set('planilla', generatePlanilla({ libro, periodo, mes, asiento }))
    }
    return this.apiReport.get(`${baseExportacion}/download-formato-detalle-asiento-desglosado-estandar`, params, API_MESSAGE.DOWNLOAD_ASIENTO_DESGLOZADO_EXCEL)
  }

  importAsiento(sender: any) {
    return firstValueFrom(this.api.post(`${baseImportacion}/detalle-asiento-apertura`, sender, null, API_MESSAGE.IMPORT_ASIENTO))
  }
  importAsientoDesglozado(sender: any) {
    return firstValueFrom(this.api.post(`${baseImportacion}/detalle-asiento-apertura-desglosado`, sender, null, API_MESSAGE.IMPORT_ASIENTO_DESGLOZADO))
  }

}
