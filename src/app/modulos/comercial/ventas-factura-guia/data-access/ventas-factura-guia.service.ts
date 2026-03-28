import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { VentasFacturaGuiaFiltro } from '../models/ventas-factura-guia-filtro.model';
import { VentasFacturaGuiaResponse } from '../models/ventas-factura-guia-response.model';
import { urlErp } from '../../../../shared/utils/general/url';
import { SesionService } from 'core-tsi';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { ApiService } from '../../../../shared/data-access/api.service';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';

@Injectable({
  providedIn: 'root'
})

export class VentasFacturaGuiaService {

  private api = inject(ApiService)
  private sesion = inject(SesionService)
  
  private get codUser () {
    return this.sesion.getCodUser()
  }
  
  private readonly rutas: { [key: number]: string } = {
    1: 'factura',
    3: 'boleta',
    7: 'nota-credito',
    8: 'nota-debito'
  };

  findAll(sender: VentasFacturaGuiaFiltro): Observable<VentasFacturaGuiaResponse[]> {
    const params = new HttpParams()
      .set('situac', sender.situac)
      .set('fdesde', sender.fdesde)
      .set('fhasta', sender.fhasta)
      .set('codsuc', sender.codsuc)
      .set('lugemi', sender.lugemi)
      .set('codven', sender.codven)
      .set('destino', sender.destino ?? '')
      .set('tipdoc', sender.tipdoc)
      .set('codmot', sender.codmot ?? '')
      .set('estadoSunat', sender.estadoSunat ?? '')
      .set('codcli', sender.codcli)
      .set('limit', sender.limit ? sender.limit : 100)
      .set('offset', sender.offset ? sender.offset : 0)
    return this.api.get<VentasFacturaGuiaResponse[]>(`${urlErp}/consultas/comprobantes`, params)
      .pipe(throwIfEmptyArray())
  }

  eliminar(tipdoc: number, numint: number) {
    const ruta = this.rutas[tipdoc]
    const params = new HttpParams().set('coduser', this.codUser)
    return this.api.put(`${urlErp}/${ruta}/${numint}/eliminar`, null, params)
  }
  calcular(dataSender: DocumentosCab, tipdoc:number): Observable<any> {
    return this.api.put(`${urlErp}/${this.rutas[tipdoc]}/calcular`, dataSender)
  }
  guardarComprobante(dataSender: DocumentosCab,tipdoc:number): Observable<any> {
    return this.api.post(`${urlErp}/${this.rutas[tipdoc]}`, dataSender)
  }
   getAnticipos(sender: DocumentosCab, tipdoc?: number): Observable<any> {
    return this.api.put(`${urlErp}/${this.rutas[tipdoc ?? 1]}/anticipo-det`, sender)
  }
}