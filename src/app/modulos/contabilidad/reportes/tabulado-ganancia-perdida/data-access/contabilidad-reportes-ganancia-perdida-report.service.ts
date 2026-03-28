import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { SesionService } from 'core-tsi';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlReport}/reportes/contabilidad/Tabulacion`

@Injectable({
  providedIn: 'root'
})
export class ContabilidadReportesGananciaPerdidaReportService {

  private apiReport = inject(ApiReportService)
  private sesion = inject(SesionService)

  private get ruc () {
    return this.sesion.getRuc()
  }

  private get razonc () {
    return this.sesion.getValue('empresa', '')
  }

  downloadGananciaPerdidaFuncion(periodo:number, checkDetalleAsiento:boolean, modo:number, desModo:string) {
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('muestacc', checkDetalleAsiento ? 'S' : 'N' )
    .set('formac', modo ?? '')
    .set('desFormac', desModo ?? '')
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    return this.apiReport.get(`${baseUrl}/gananciaperdida/excel`, params, API_MESSAGE.DOWNLOAD_GANANCIA_PERDIDAS_FUNCION)
  }

  downloadGananciaPerdidaProyecto(periodo:number, checkDetalleAsiento:boolean, modo:number, desModo:string) {
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('muestacc', checkDetalleAsiento ? 'S' : 'N' )
    .set('formac', modo ?? '')
    .set('desFormac', desModo ?? '')
    return this.apiReport.get(`${baseUrl}/gananciaperdida-proyecto/excel`, params, API_MESSAGE.DOWNLOAD_GANANCIA_PERDIDAS_PROYECTO)
  }

  downloadGananciaPerdidaReferenciaContable(periodo:number, checkDetalleAsiento:boolean, modo:number, desModo:string) {
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('muestacc', checkDetalleAsiento ? 'S' : 'N' )
    .set('formac', modo ?? '')
    .set('desFormac', desModo ?? '')
    return this.apiReport.get(`${baseUrl}/gananciaperdida-ccosto/excel`, params, API_MESSAGE.DOWNLOAD_GANANCIA_PERDIDAS_REFERENCIA)
  }

}
