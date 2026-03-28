import { inject, Injectable } from '@angular/core';
import { urlErp } from '@shared/utils/general/url';
import { HttpParams } from '@angular/common/http';
import { ConsultaContabilidad } from '@contabilidad-shared/models/consulta-contabilidad';
import { forkJoin, map, Observable, of } from 'rxjs';
import { MantenerAsientoResponse } from '@mantener-asiento/models/mantener-asiento-response';
import { ApiService } from '@shared/data-access/api.service';
import { DetalleMantenerAsiento, MantenerAsientoRequest } from '@mantener-asiento/models/mantener-asiento-request';
import { extractDayFromDateString } from '@contabilidad/shared/utils/funciones';
import { createIDSaldo } from '@contabilidad/modals/helper/fn-create-id-saldo';
import { LibrosContables } from '../utils/constantes';
import { TbancosService } from '@configuracion/tbancos/data-access/tbancos.service';
import { FlujoCajaService } from '@configuracion/flujo-caja/data-access/flujo-caja.service';
import { UnidadNegocioService } from '@configuracion/unidad-negocio/data-access/unidad-negocio.service';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/asiento-contable`

@Injectable({
  providedIn: 'root'
})
export class MantenerAsientoService {

  private api = inject(ApiService)
  private readonly tbancosService = inject(TbancosService)
  private readonly flujoCaja = inject(FlujoCajaService)
  private readonly unidadNegocio = inject(UnidadNegocioService)

  getResources(libro: LibrosContables, factorFlujo:boolean) {
      const invalidFlujo = libro == LibrosContables.ASIENTO_APERTURA || !factorFlujo;
      const invalidBanco = libro == LibrosContables.ASIENTO_APERTURA;
      return forkJoin({
        bancos: invalidBanco ? of([]) : this.tbancosService.findAll(),
        flujos: invalidFlujo ? of([]) : this.flujoCaja.findAll(),
        unidades: invalidFlujo ? of([]) : this.unidadNegocio.findAll()
      })
  }

  findAll(sender:ConsultaContabilidad):Observable<MantenerAsientoResponse[]>{
    const {libro,periodo,mes,situac, codcli,fdesde, fhasta, asiento} = sender
    const params = new HttpParams()
    .set('situac', situac ?? '')
    .set('codcli', codcli ?? '')
    .set('fdesde', fdesde ?? '')
    .set('fhasta', fhasta ?? '')
    .set('asiento', asiento ?? '')
    .set('limit',1000)
    .set('offset', 0)
    return this.api.get<MantenerAsientoResponse[]>(`${baseUrl}/asientos/${libro}/${periodo}/${mes}`, params, API_MESSAGE.FIND_ALL_ASIENTOS)
  }

  findByAsiento(libro:string, periodo:number, mes:number, asiento:number){
    return this.api.get<MantenerAsientoRequest>(`${baseUrl}/obtener/${libro}/${periodo}/${mes}/${asiento}`, null, API_MESSAGE.FIND_ASIENTO).pipe(
      map((response:MantenerAsientoRequest) => ({ 
      cabecera: ({...response.cabecera, 
        tipcam: response.cabecera.tcamb01 / response.cabecera.tcamb02,
        dia: extractDayFromDateString(response.cabecera.fecha)}),
        detalle: response.detalle.map(det => ({...det,
        id: createIDSaldo(det.cuenta, det.codigo, det.tdocum, det.serie, det.numero), 
        tcambio: det.tcambio01 / det.tcambio02, 
        disabledCuenta: !!det.cuenta,
        disabledCCosto: !!det.ccosto,
        disabledProyec: !!det.proyec,
        disabledSubcco: !!det.subcco,
        allDisabledCliente:true,
        disabledFecha: true,
        disabledNumero: true,
        disabledSerie: true,
        disabledTdocum: true})) }))
    )
  }

  save(sender:MantenerAsientoRequest){
    return this.api.post(`${baseUrl}`, sender, null, API_MESSAGE.SAVE_ASIENTO)
  }

  generateApertura(periodo:number){
    return this.api.get<DetalleMantenerAsiento[]>(`${baseUrl}/genera-asiento-apertura/${periodo}`, null, API_MESSAGE.GENERATE_ASIENTO_APERTURA)
  }

  
}
