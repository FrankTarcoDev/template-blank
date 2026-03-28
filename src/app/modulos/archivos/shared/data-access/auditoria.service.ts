import { inject, Injectable } from '@angular/core';
import { AuditoriaTypes } from '../models/auditoria-type';
import { firstValueFrom } from 'rxjs';
import { Auditoria } from '../models/auditoria.model';
import { ApiService } from '@shared/data-access/api.service';
import { urlConfig, urlErp } from '@shared/utils/general/url';
import { HttpParams } from '@angular/common/http';

interface AuditoriaConfigParams {
  tipo: number
  codigo?: string
  sistema?: number
  periodo?: number
  mes?: number
  motivo?: number
}

@Injectable({
  providedIn: 'root'
})

export class AuditoriaService {

  private api = inject(ApiService)

  getAuditoriaTipoCambio(fecha?: string, moneda?: string): Promise<Auditoria[]> {
    const params = new HttpParams()
      .set("fecha", fecha)
      .set("moneda", moneda)
    const observable = this.api.get<Auditoria[]>(`${urlErp}/tcambio/historial-auditoria`, params)
    return firstValueFrom(observable)
  }

  getAuditoriaCliente(type: AuditoriaTypes, codigo?: string): Promise<Auditoria[]> {
    const completar = codigo ?
      `historial-auditoria/${type}/${codigo}` :
      `historial-eliminacion/${type}`

    const observable = this.api.get<Auditoria[]>(`${urlErp}/interlocutor/${completar}`)
    return firstValueFrom(observable)
  }

  getAuditoriaArticulo(tipinv?: number, codigo?: string): Promise<Auditoria[]> {
    const completar = codigo ?
      `historial-auditoria/${tipinv}/${codigo}` :
      `historial-eliminacion`

    const observable = this.api.get<Auditoria[]>(`${urlErp}/articulo/${completar}`)
    return firstValueFrom(observable)
  }

  getAuditoriaPlanCuentas(cuenta?: string): Promise<Auditoria[]> {
    const completar = cuenta ?
      `historial-auditoria/${cuenta}` :
      `historial-eliminacion`

    const observable = this.api.get<Auditoria[]>(`${urlErp}/plan-cuentas/${completar}`)
    return firstValueFrom(observable)
  }

  getAuditoriaTransportista(codtra?: string): Promise<Auditoria[]> {
    const completar = codtra ?
      `historial-auditoria/${codtra}` :
      `historial-eliminacion`

    const observable = this.api.get<Auditoria[]>(`${urlErp}/transportista/${completar}`)
    return firstValueFrom(observable)
  }

  getAuditoriaContacto(codcont?: string): Promise<Auditoria[]> {
    const completar = codcont ?
      `historial-auditoria/${codcont}` :
      `historial-eliminacion`

    const observable = this.api.get<Auditoria[]>(`${urlErp}/contacto/${completar}`)
    return firstValueFrom(observable)
  }

  getAuditoriaConfiguracion(params: AuditoriaConfigParams): Promise<Auditoria[]> {
    const { tipo, ...query } = params
    const auditoriaKeysMap: Record<number, (keyof AuditoriaConfigParams)[]> = {
      [AuditoriaTypes.PERIODO_CONTABLE]: ['sistema', 'periodo'],
      [AuditoriaTypes.LIBRO_DETALLE]: ['codigo', 'periodo', 'mes'],
      [AuditoriaTypes.CUENTAS_LIBROS]: ['codigo', 'motivo']
    }
    const keys = auditoriaKeysMap[tipo] ?? ['codigo']
    const endpoint = keys.every(k => query[k] != null) ? `historial-auditoria/${tipo}` : `historial-eliminacion/${tipo}`
    let httpParams = new HttpParams()
    for (const [k, v] of Object.entries(query)) { if (v != null) httpParams = httpParams.set(k, String(v)) }
    return firstValueFrom(this.api.get<Auditoria[]>(`${urlErp}/auditoria/${endpoint}`, httpParams))
  }

  findGLosarioById(tipglo: number) {
    return this.api.get(`${urlConfig}/glosario-det/buscar-json/${tipglo}`)
  }
}
