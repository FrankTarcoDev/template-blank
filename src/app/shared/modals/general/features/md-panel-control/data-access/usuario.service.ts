import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp, urlReport } from '@shared/utils/general/url';
import { Usuario } from '../models/usuario.model';
import { API_MESSAGE } from './api-message';
import { ImagenBase64 } from '@archivos/articulo/mantenimiento/models/imagenBase64.model';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private apiService = inject(ApiService)
  private apiReport = inject(ApiReportService)
  findUserByCodUser(coduser: string) {
    return this.apiService.get(`${urlErp}/usuario/${coduser}`,null,API_MESSAGE.FIND_USER_BY_CODUSER)
  }
  findFirma(id_cia:any,coduser:any,item?:any){
       const params = new HttpParams()
      .set('item', item);
      return this.apiReport.get(`${urlReport}/usuario/${id_cia}/public/${coduser}/firma`,params, API_MESSAGE.FIND_FIRMA)
  }
  update(data: Usuario) {
    return this.apiService.put(`${urlErp}/usuario`, data, null,API_MESSAGE.UPDATE_USER)
  }
  updateFirma(coduser:string, imagenBase64: ImagenBase64){
    return this.apiService.post(`${urlErp}/usuario/${coduser}/firma`, imagenBase64,null, API_MESSAGE.UPDATE_FIRMA)
  }
  deleteFirma(coduser:string, item:number){
    const params = new HttpParams()
      .set('item', item)
    return this.apiService.delete(`${urlErp}/usuario/${coduser}/firma`, params, API_MESSAGE.DELETE_FIRMA)
  }
}
