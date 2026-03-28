import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClaseCabecera } from '../models/general/recursos.model';
import { formatDate } from 'shared-tsi';
import { urlErp } from '../utils/general/url';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})

export class RecursosService {

  private api = inject(ApiService)
  private fecha = new Date()
  private fechaAnioPasado = formatDate(new Date(new Date().setFullYear(new Date().getFullYear() - 1)))

  getUltimoDiaPeriodoAnterior() {
    return formatDate(new Date(this.fecha.getFullYear() - 1, 11, 31));
  }

  getDiaActual(): number {
    return this.fecha.getDate()
  }

  getMesActual(): number {
    return this.fecha.getMonth() + 1
  }

  getMesEnero(): number {
    return new Date(this.fecha.getFullYear(), 0, 1).getMonth() + 1
  }

  getPeriodoActual(): number {
    return this.fecha.getFullYear()
  }

  getFechaActual(): string {
    return formatDate(this.fecha)
  }

  getFechaAnioPasado(): string {
    return this.fechaAnioPasado
  }

  getFechaEnero(): string {
    const fechaEnero = new Date(this.fecha.getFullYear(), 0, 1)
    return formatDate(fechaEnero)
  }

  getPrimerDiaMesActual(): string {
    const fechaPrimerDia = new Date(this.fecha.getFullYear(), this.fecha.getMonth(), 1)
    return formatDate(fechaPrimerDia)
  }

  getFechaPeriodoAnterior(cantidad?: number) {
    const fechaActual = new Date();
    const nuevaFecha = new Date(fechaActual);
    nuevaFecha.setFullYear(fechaActual.getFullYear() - (cantidad ?? 1))
    return formatDate(nuevaFecha)
  }

  findAllClasesByTipoDoc(tipdoc: number, soloObligatorios?: boolean, soloEditables?: boolean): Observable<ClaseCabecera[]> {
    const params = new HttpParams()
      .set('soloObligatorios', soloObligatorios ? soloObligatorios : false)
      .set('soloEditables', soloEditables ? soloEditables : false)
    return this.api.get<ClaseCabecera[]>(`${urlErp}/documento-generico/${tipdoc}/clases-cabecera`, params)
  }

  getTipoDocumentoForService(tipdocs: string, descri: string): Observable<any[]> {
    const params = new HttpParams()
      .set('tipdocs', tipdocs)
      .set('descri', descri)
    return this.api.get<any[]>(`${urlErp}/documentos-tipo/buscar`, params)
  }

  getMotivosForService(tipdoc: number, id: string | number): Observable<any[]> {
    const params = new HttpParams()
      .set('tipdoc', tipdoc)
      .set('id', id)
    return this.api.get<any[]>(`${urlErp}/motivo/buscar`, params)
  }

  getUsuarios(coduser: string, nombres: string) {
    const params = new HttpParams()
      .set('coduser', coduser)
      .set('nombres', nombres)
    return this.api.get<any[]>(`${urlErp}/usuario/buscar`, params)
  }

  getProyectos(descri: string, limit: number, offset: number) {
    const params = new HttpParams()
      .set('descri', descri)
      .set('limit', limit)
      .set('offset', offset)
    return this.api.get<any[]>(`${urlErp}/plan-cuentas/tproyecto/buscar`, params)
  }

  getCobradores() {
    return this.api.get<any[]>(`${urlErp}/cobrador/buscar`)
  }
}
