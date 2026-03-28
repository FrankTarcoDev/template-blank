import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlExport, urlReport } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { SesionService } from 'core-tsi';
import { formatFloat } from 'shared-tsi';
import { DetalleProvisionObligacionesRequest } from '../models/provision-obligaciones.request';

const baseUrl = `${urlReport}/cliente/eecc/provision-obligaciones`
const baseExport = `${urlExport}/exportacionFormato/provision-obligaciones`
const baseImportacion = `${urlExport}/importaExcel`

@Injectable({
  providedIn: 'root'
})
export class ProvisionObligacionesReportService {

  private apiReport = inject(ApiReportService)
  // private api = inject(ApiService)
  private sesion = inject(SesionService)

  print(planilla: string) {
    const params = new HttpParams()
      .set('planilla', planilla ?? '')
    return this.apiReport.get(`${baseUrl}.pdf`, params, API_MESSAGE.PRINT_PLANILLA_PROVISION_OBLIGACIONES)
  }

  downloadFormatBlank() {
    return this.apiReport.get(`${baseExport}/excel`, null, API_MESSAGE.DOWNLOAD_FORMAT_BLANK_PROVISION_OBLIGACIONES)
  }

  importProvision(file:File, moneda:string, tipcam:number) {
    const tcambio = tipcam ? formatFloat(tipcam,3) : 0
    const formData = new FormData()
    formData.append('file', file)
    formData.append('nombrearchivo', file.name)
    formData.append('ruc', this.sesion.getRuc())
    formData.append('razonc', this.sesion.getValue('empresa',''))
    formData.append('moneda', moneda ?? '')
    formData.append('tipcam', tcambio?.toFixed(3))
    return this.apiReport.postNoBlob<{pdf:any, list:DetalleProvisionObligacionesRequest[], message:string}>(`${baseImportacion}/detalle-provision-obligaciones`, formData, null)
  }
}
