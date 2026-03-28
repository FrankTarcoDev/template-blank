import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { TProyectos } from '@contabilidad-configuracion-proyectos/models/TProyectos.model';
import { urlErp } from '@shared/utils/general/url';
import { situacionProyectoKeyList } from '@contabilidad-configuracion-proyectos/utils/constantes';

const urlTProyecto = `${urlErp}/plan-cuentas/tproyecto`

@Injectable({
  providedIn: 'root'
})
export class TProyectosService {

  private http = inject(HttpClient)

  findAll(descri?: string, limit?: number, offset?: number): Observable<TProyectos[]> {
    const params = new HttpParams()
      .set('descri', descri ? descri : '')
      .set('limit', limit ? limit : 60)
      .set('offset', offset ? offset : 0)

    return this.http.get<any>(`${urlTProyecto}/buscar`, { params }).pipe(
      map(result => (result.list ?? []).map(add => ({...add,dessituac:situacionProyectoKeyList[add.situac]})))
    )
  }

  save(sender: TProyectos): Observable<any> {
    return this.http.post(urlTProyecto, sender)
  }
  
  update(sender: TProyectos): Observable<any> {
    return this.http.put(urlTProyecto, sender)
  }
  
  delete(codigo: string): Observable<any> {
    return this.http.delete(`${urlTProyecto}/${codigo}`)
  }
}
