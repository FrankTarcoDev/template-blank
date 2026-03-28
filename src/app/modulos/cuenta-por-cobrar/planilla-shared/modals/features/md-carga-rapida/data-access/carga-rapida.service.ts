import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { Observable } from 'rxjs';
import { urlErp } from '@shared/utils/general/url';
import { HttpParams } from '@angular/common/http';
import { Prov100Response } from '../models/prov100.response';
import { DocPendienteCuentasCobrar } from '../../md-buscar-cuentas-cobrar/models/doc-pendiente.model';
import { PlanillaBancoTipo } from '@cuentas-cobrar/planilla-bancos/utils/constantes';
import { operacionConfig } from '../utils/configuracion';
import { Dcta100 } from '../models/dcta100.model';

@Injectable({
  providedIn: 'root'
})
export class CargaRapidaService {
  private api = inject(ApiService)

  findDocsDcta100(tipdoc:number, docume:string):Observable<Dcta100> {
    return this.api.get<Dcta100>(`${urlErp}/dcta-100/${tipdoc}/${docume}`)
  }
  findDocsProv100(codpro:string, tipdoc:number, docume:string):Observable<Prov100Response> {
    const params = new HttpParams()
      .set('codpro', codpro)
      .set('tipdoc', tipdoc)
      .set('docume', docume)
    return this.api.get<Prov100Response>(`${urlErp}/prov-100/buscar`, params)
  }
  findDocsPendientesInterlocutor(codcli:string ,tipdoc:number ,fhasta:string, codmon: string,tipoPlanilla:PlanillaBancoTipo): Observable<DocPendienteCuentasCobrar[]> {
     const { operac, tippla, hasMoneda } = operacionConfig[tipoPlanilla];
      const params = new HttpParams()
        .set('codcli', codcli)
        .set('tipdoc', tipdoc)
        .set('fhasta', fhasta)
        .set('operac', operac)
        .set('codmon', hasMoneda ? codmon : '')
        .set('tippla', tippla);
      return this.api.get<DocPendienteCuentasCobrar[]>(`${urlErp}/cuentas-por-cobrar/documentos-pendientes-cliente-operac`, params);
  }
  findDocsPendientesOperacion(tipdoc:number, docume:string, fhasta:string, codmon: string,tipoPlanilla:PlanillaBancoTipo): Observable<DocPendienteCuentasCobrar[]> {
    const { operac, tippla, hasMoneda } = operacionConfig[tipoPlanilla];
    const params = new HttpParams()
      .set('tipdoc', tipdoc)
      .set('docume', docume)
      .set('fhasta', fhasta)
      .set('operac', operac)
      .set('codmon', hasMoneda ? codmon : '')
      .set('tippla', tippla);
     
    return this.api.get<DocPendienteCuentasCobrar[]>(`${urlErp}/cuentas-por-cobrar/documentos-pendientes-operac`, params);
   
  }
}
