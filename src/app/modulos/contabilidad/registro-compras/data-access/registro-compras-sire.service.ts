import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ConsultaContabilidad } from '@contabilidad/shared/models/consulta-contabilidad';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { RegistroComprasResponse } from '../models/registro-compras-response';
import { map } from 'rxjs';
import { ValidaSireExcluirRequest } from '../models/valida-sire-excluir.request';
import { ValidaSireDeleteRequest } from '../models/valida-sire-delete.request';

const baseRegCompras = `${urlErp}/registro-compras`

@Injectable({
  providedIn: 'root'
})
export class RegistroComprasSireService {

  private api = inject(ApiService)

  findAllSire(sender: ConsultaContabilidad) {
    const params = new HttpParams()
      .set('libro', sender.libro ?? '')
      .set('periodo', sender.periodo ?? '')
      .set('mes', sender.mes ?? '')
      .set('limit', sender.limit ?? 500)
      .set('offset', sender.offset ?? 0)
    return this.api.get<RegistroComprasResponse[]>(`${baseRegCompras}/sire/buscar`, params).pipe(
      map(data => data.map(item => ({
        ...item,
        disabledCtagasto: !!item.ctagasto,
        disabledCCosto: !!item.ccosto,
        disabledSubcco: !!item.subccosto,
        disabledProyec: !!item.proyec
      })))
    )
  }

  findAllValidaSire(sender: ConsultaContabilidad) {
    const params = new HttpParams()
      .set('libro', sender.libro ?? '')
      .set('periodo', sender.periodo ?? '')
      .set('mes', sender.mes ?? '')
      .set('swsire', sender.swsire ?? '')
      .set('limit', sender.limit ?? 500)
      .set('offset', sender.offset ?? 0)
    return this.api.get<RegistroComprasResponse[]>(`${baseRegCompras}/valida-sire/buscar`, params)
  }

  excluirSire(sender:ValidaSireExcluirRequest) {
    return this.api.put(`${baseRegCompras}/valida-sire/excluir`, sender)
  }

  deleteValidaSire(sender:ValidaSireDeleteRequest[]) {
    return this.api.post(`${baseRegCompras}/valida-sire/delete`, sender)
  }

  delete(codpro:string,tdocum:string, serie:string,numero:string){
    const params = new HttpParams()
    .set('codpro', codpro ?? '')
    .set('tdocum', tdocum ?? '')
    .set('serie', serie ?? '')
    .set('numero', numero ?? '')
    return this.api.delete(`${baseRegCompras}/sire`, params)
  }

}
