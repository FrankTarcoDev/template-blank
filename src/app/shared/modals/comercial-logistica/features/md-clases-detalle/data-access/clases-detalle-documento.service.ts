import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { ClaseDetalleResponse, CodigoClase } from '../models/clase-detalle.model';
import { catchError, map, of, tap } from 'rxjs';
import { getClasesDetalleDocumento } from '../utils/funciones';
import { SesionService } from 'core-tsi';

@Injectable({
  providedIn: 'root',
})
export class ClasesDetalleDocumentoService {
  private apiService = inject(ApiService);
  private sesion = inject(SesionService);
  constructor() {}
  findClasesByTipoDocumento(tipdoc: number, clase: number, descri: string) {
    const params = new HttpParams()
      .set('tipdoc', tipdoc)
      .set('clase', clase)
      .set('descri', descri);
    return this.apiService.get<CodigoClase[]>(
      `${urlErp}/clases-genericas/documento-det/codigo/buscar`,
      params,
    );
  }
  findCodigoClase(tipdoc: number) {
    const params = new HttpParams().set('tipdoc', tipdoc);
    return this.apiService.get<ClaseDetalleResponse[]>(
      `${urlErp}/clases-genericas/documento-det/buscar`,
      params
    );
  }
  findClasesDetalleDocumento(tipdoc: number) {
    return this.findCodigoClase(tipdoc).pipe(
      map((clasesDetalle: ClaseDetalleResponse[]) =>
        getClasesDetalleDocumento(clasesDetalle, this.sesion)
      ),
      catchError(() => of([]))
    );
  }
}
