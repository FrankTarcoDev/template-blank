import { inject, Injectable } from '@angular/core';
import { urlErp } from '../../../../shared/utils/general/url';
import { Observable } from 'rxjs';
import { ApiService } from '../../../../shared/data-access/api.service';
import { RegistroComprasRequest } from '../models/registro-compras-request';
import { UpdateDetraccionData } from '../models/detraccion.store.interface';
import { AssignDua } from '@contabilidad/modals/models/assign-dua.model';

const baseUrl = `${urlErp}/registro-compras`

@Injectable({
  providedIn: 'root'
})
export class RegistroComprasManagerService {

  private api = inject(ApiService)


  calculate(sender: RegistroComprasRequest) {
    return this.api.put<RegistroComprasRequest>(`${baseUrl}/contabilizar/calcular`, sender)
  }

  contabilizar(sender: RegistroComprasRequest) {
    return this.api.put(`${baseUrl}/contabilizar`, sender)
  }

  descontabilizar(tipo: number, docume: number): Observable<any> {
    return this.api.put(`${baseUrl}/descontabilizar/${tipo}/${docume}`, null)
  }

  anular(tipo: number, docume: number): Observable<any> {
    return this.api.put(`${baseUrl}/anular/${tipo}/${docume}`, null)
  }

  updateDetraccion(sender:UpdateDetraccionData){
    return this.api.put(`${baseUrl}/actualiza-detraccion`, sender)
  }

  asignarDua(sender:AssignDua){
    return this.api.put(`${baseUrl}/asignar-dua`, sender)
  }

  
  
}
