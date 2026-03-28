import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { Ubicacion } from '@contabilidad-configuracion-ubicaciones/models/ubicacion';
import { map } from 'rxjs';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/tubicacion`
const baseUrlCrud = `${urlErp}/ubicacion`

@Injectable({
  providedIn: 'root'
})
export class UbicacionesService {

  private api = inject(ApiService)

  findAll(){
    return this.api.get<Ubicacion[]>(`${baseUrl}/buscar`, null, API_MESSAGE.FIND_ALL_UBICACION).pipe(
      map((response: any) => response.list)
    );
  }

  save(data:Ubicacion){
    return this.api.post(baseUrlCrud,data, null, API_MESSAGE.SAVE_UBICACION)
  }

  update(data:Ubicacion){
    return this.api.put(baseUrlCrud,data, null, API_MESSAGE.UPDATE_UBICACION)
  }

  delete(codubi:number){
    return this.api.delete(`${baseUrlCrud}/${codubi}`, null, API_MESSAGE.DELETE_UBICACION)
  }
}
