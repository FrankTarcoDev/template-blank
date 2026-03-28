import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { HttpParams } from '@angular/common/http';
import { ProveedorClaseArticulo } from '@proveedor/models/proveedor-clase-articulo';
import { DETALLE_PROVEEDOR, getPathDetalleProveedor } from '@proveedor/utils/constantes';

const baseClaseArticulo = `${urlErp}/cliente-articulo-clase`;
const baseRegistroCompras = `${urlErp}/cliente-compr010`;

@Injectable({
  providedIn: 'root'
})

export class ProveedorDetalleService {

  private api = inject(ApiService)

  findAll(usecase: DETALLE_PROVEEDOR, codcli: string, tipcli: string = 'B') {
    const params = new HttpParams()
      .set('tipcli', tipcli ?? '')
      .set('codcli', codcli ?? '')
    return this.api.get<any[]>(`${getPathDetalleProveedor(usecase)}/buscar`, params)
  }

  saveClase(sender: ProveedorClaseArticulo) {
    return this.api.post(`${baseClaseArticulo}`, sender)
  }

  updateClase(sender: ProveedorClaseArticulo) {
    return this.api.put(`${baseClaseArticulo}`, sender)
  }

  deleteClase(codcli: string, clase: number, codigo: string, tipcli: string = 'B') {
    const params = new HttpParams()
      .set('tipcli', tipcli ?? '')
      .set('codcli', codcli ?? '')
      .set('clase', clase ?? '')
      .set('codigo', codigo ?? '')
    return this.api.delete(`${baseClaseArticulo}/eliminar`, params)
  }

  saveDefectoCompras(sender: ProveedorClaseArticulo) {
    return this.api.post(`${baseRegistroCompras}`, sender)
  }

  updateDefectoCompras(sender: ProveedorClaseArticulo) {
    return this.api.put(`${baseRegistroCompras}`, sender)
  }

  deleteDefectoCompras(codcli: string, clase: number, tipcli: string = 'B') {
    const params = new HttpParams()
      .set('tipcli', tipcli ?? '')
      .set('codcli', codcli ?? '')
      .set('clase', clase ?? '')
    return this.api.delete(`${baseRegistroCompras}`, params)
  }
}
