import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { Bancos } from '@cliente/mantenimiento/models/cliente-response.model';
import { ClaseCodigoGenerico, Clases } from '@archivos/shared/models/clase-codigo.model';
import { DETALLE_CLIENTE } from '../utils/constantes';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';
import { map } from 'rxjs';

const baseUrl = `${urlErp}/cliente`
const baseProveedor = `${urlErp}/proveedor`
// const baseContacto = `${urlErp}/contacto`
const baseDirecciones = `${urlErp}/cliente/direcciones-envio`

@Injectable({
  providedIn: 'root'
})

export class ClienteDetalleService {

  private api = inject(ApiService)

  private mapPath = {
    [ARCHIVOS_TYPE.CLIENTE]: baseUrl,
    [ARCHIVOS_TYPE.PROVEEDOR]: `${baseProveedor}`,
    [DETALLE_CLIENTE.DIRECCIONES]: baseDirecciones
  }

  saveBanco(sender: Bancos) {
    return this.api.post(`${baseUrl}/${sender.codcli}/bancos`, sender)
  }

  updateBanco(sender: Bancos) {
    return this.api.put(`${baseUrl}/${sender.codcli}/bancos`, sender)
  }

  deleteBanco(codcli: string, codban: number, tipcta: number, moneda: string) {
    return this.api.delete(`${baseUrl}/${codcli}/bancos/${codban}/tipo-cuenta/${tipcta}/moneda/${moneda}`)
  }

  findAllClases(usecase: ARCHIVOS_TYPE = ARCHIVOS_TYPE.CLIENTE) {
    return this.api.get<Clases[]>(`${this.mapPath[usecase]}/clases`)
  }

  findAllClasesCodigos(clase: string, usecase: ARCHIVOS_TYPE = ARCHIVOS_TYPE.CLIENTE) {
    return this.api.get<ClaseCodigoGenerico[]>(`${this.mapPath[usecase]}/clases/${clase}/codigos`)
  }

  deleteDetalle(codcli: string, codigo: string, propiedad: DETALLE_CLIENTE, usecase: ARCHIVOS_TYPE = ARCHIVOS_TYPE.CLIENTE) {
    return this.api.delete(`${this.mapPath[usecase]}/${codcli}/${propiedad == DETALLE_CLIENTE.CONTACTOS ? `${propiedad}s` : propiedad}/${codigo}`)
  }

  findAllClasesByDetalle(codcli: string, codigo:string, propiedad: DETALLE_CLIENTE) {
    return this.api.get<Clases[]>(`${this.mapPath[ARCHIVOS_TYPE.CLIENTE]}/${codcli}/${propiedad == DETALLE_CLIENTE.CONTACTOS ? `${propiedad}s` : propiedad}/${codigo}`).pipe(
      map((response:any) => propiedad == DETALLE_CLIENTE.DIRECCIONES ? response.clases : response.clases.map(item => ({...item, desclase: item.claseDesc, descodigo: item.codigoDesc})))
    )
  }

  findAllClasesDetalle(usecase: ARCHIVOS_TYPE = ARCHIVOS_TYPE.CLIENTE) {
    return this.api.get<any[]>(`${this.mapPath[usecase]}/clases`)
  }

  findAllClasesCodigosDetalle(clase: string, usecase: ARCHIVOS_TYPE = ARCHIVOS_TYPE.CLIENTE) {
    return this.api.get<ClaseCodigoGenerico[]>(`${this.mapPath[usecase]}/clases/${clase}/codigos`)
  }

  deleteClaseDetalle(codcli: string, maincodigo:string, codclase: string, codigo:string, usecase: DETALLE_CLIENTE = DETALLE_CLIENTE.CONTACTOS){
      return this.api.delete(`${baseUrl}/${codcli}/${usecase == DETALLE_CLIENTE.CONTACTOS ? `${usecase}s` : usecase}/${maincodigo}/clases/${codclase}/codigos/${codigo}`)
    }
}
