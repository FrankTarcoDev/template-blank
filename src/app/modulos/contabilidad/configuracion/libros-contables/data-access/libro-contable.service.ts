import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map } from 'rxjs';
import { LibroContable } from '@contabilidad-configuracion-libros-contables/models/libro-contable.model';
import { motivoLibroContableKeyList } from '@contabilidad-configuracion-libros-contables/utils/constantes';
import { urlErp } from '@shared/utils/general/url';
import { ApiService } from '@shared/data-access/api.service';
import { ValidaPeriodo } from '../models/valida-periodo.model';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/libros-contables/tlibro`
const baseUrlV2 = `${urlErp}/libros-contables/libro`
const baseNormal = `${urlErp}/libros-contables`

@Injectable({
  providedIn: 'root'
})
export class LibroContableService {

  private api = inject(ApiService)

  findAll(activo?: boolean) {
    const params = new HttpParams()
      .set('activo', activo == null ? '' : activo)
    return this.api.get<LibroContable[]>(`${baseUrl}/buscar`, params, API_MESSAGE.SEARCH_LIBRO_CONTABLE).pipe(
      map(result => result.map(item => ({...item,desmot:motivoLibroContableKeyList[item.motivo]})))
    )
  }

  validatePeriodo(libro:string, periodo:number){
    return this.api.get<ValidaPeriodo>(`${baseNormal}/validar/${libro}/${periodo}`, null, API_MESSAGE.VALIDATE_PERIODO)
  }

  findOfCajaChicaContable(){
    return this.api.get<LibroContable[]>(`${urlErp}/caja-chica-contable/libros`, null, API_MESSAGE.FIND_CAJA_CHICA_CONTABLE)
  }

  findOfCuentasCobrar() {
    return this.api.get<LibroContable[]>(`${urlErp}/libros-contables/tlibro/cancelaciones-cxc`, null, API_MESSAGE.FIND_CUENTAS_COBRAR)
  }

  findByClase(clase:number) {
    const params = new HttpParams()
      .set('clase', clase ?? '')
    return this.api.get<LibroContable[]>(`${baseUrl}/buscar-v2`, params, API_MESSAGE.FIND_BY_CLASE)
  }

  createSequence(periodo:number){
    return this.api.post(`${baseUrlV2}/crea-libros-anual/${periodo}`, null, null, API_MESSAGE.CREATE_SEQUENCE)
  }

  findById(libro:string){
    return this.api.get<LibroContable>(`${baseUrl}/${libro}`, null, API_MESSAGE.FIND_BY_ID)
  }

  save(sender: LibroContable) {
    return this.api.post(baseUrl, sender, null, API_MESSAGE.SAVE_LIBRO_CONTABLE)
  }

  update(sender: LibroContable) {
    return this.api.put(baseUrl, sender, null, API_MESSAGE.UPDATE_LIBRO_CONTABLE)
  }

  delete(codigo: string) {
    return this.api.delete(`${baseUrl}/${codigo}`, null, API_MESSAGE.DELETE_LIBRO_CONTABLE)
  }

  deleteClase(libro:string, clase:number){
    return this.api.delete(`${baseUrl}/${libro}/clase/${clase}`, null, API_MESSAGE.DELETE_LIBRO_CONTABLE_CLASE)
  }
}
