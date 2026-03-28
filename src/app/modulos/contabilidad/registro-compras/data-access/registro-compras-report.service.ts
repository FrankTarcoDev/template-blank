import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { ApiService } from '@shared/data-access/api.service';
import { urlExport } from '@shared/utils/general/url';
import { SesionService } from 'core-tsi';

const baseUrl = `${urlExport}/registro-compras`

@Injectable({
  providedIn: 'root'
})
export class RegistroComprasReportService {

  private apiReport = inject(ApiReportService)
  private sesion = inject(SesionService)

  importTxtSire(file: File) {
    let formData = new FormData();
    formData.append('file', file);
    formData.append('ruc', this.sesion.getRuc());
    formData.append('razonc', this.sesion.getValue('empresa',''));
    formData.append('nombrearchivo', file.name);
    return this.apiReport.post(`${baseUrl}/sire/importa-txt`, formData)
  }

  importTxtHonorarios(file: File) {
    let formData = new FormData();
    formData.append('file', file);
    formData.append('ruc', this.sesion.getRuc());
    formData.append('razonc', this.sesion.getValue('empresa',''));
    formData.append('nombrearchivo', file.name);
    return this.apiReport.post(`${baseUrl}/importar-rh-txt`, formData)
  }

  importTxtValidaSire(file: File) {
    let formData = new FormData();
    formData.append('file', file);
    formData.append('ruc', this.sesion.getRuc());
    formData.append('razonc', this.sesion.getValue('empresa',''));
    formData.append('nombrearchivo', file.name);
    return this.apiReport.post(`${baseUrl}/sire/valida-txt`, formData)
  }

}
