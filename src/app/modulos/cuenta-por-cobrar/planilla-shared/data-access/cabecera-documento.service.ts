import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LibrosResponse } from '../models/libros-response.model';
import { urlErp } from '@shared/utils/general/url';


@Injectable({
  providedIn: 'root',
})
export class CabeceraDocumentoService {
  private http = inject(HttpClient)

  findLibros(): Observable<LibrosResponse[]> {
    return this.http.get<LibrosResponse[]>(`${urlErp}/libros-contables/tlibro/buscar`)
  }
}
