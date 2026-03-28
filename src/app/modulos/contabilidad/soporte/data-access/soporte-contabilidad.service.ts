import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/contabilidad/soporte`
const baseUrl2 = `${urlErp}/contabilidad-soporte`

@Injectable({
  providedIn: 'root'
})
export class SoporteContabilidadService {

  private api = inject(ApiService)

  generateAsientoVenta(tipdoc:number, periodo:number , mes:number, tasiento:number, soloPendientes:boolean) {
    const params = new HttpParams()
    .set('tipdoc', tipdoc ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('consolidado', tasiento ?? '')
    .set('soloPendientes', soloPendientes ?? true)
    return this.api.put(`${baseUrl}/generar-asiento-venta`, null, params, API_MESSAGE.GENERATE_ASIENTO_VENTA)
  }

  generateCostoVenta(periodo:number , mes:number) {
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    return this.api.put(`${urlErp}/asiento-contable/genera-costo-venta`, null, params, API_MESSAGE.GENERATE_COSTO_VENTA)
  }

  generateAsientoPlanillaCobranzaTienda(libro:string, fdesde:string, fhasta:string) {
    const params = new HttpParams()
    .set('libro', libro ?? '')
    .set('fdesde', fdesde ?? '')
    .set('fhasta', fhasta ?? '')
    return this.api.put(`${baseUrl2}/genera-asiento-planilla-cobranza-tienda`, null, params, API_MESSAGE.GENERATE_PLANILLA_COBRANZA)
  }

  generateAsientoCajaTienda(libro:string, fdesde:string, fhasta:string) {
    const params = new HttpParams()
    .set('libro', libro ?? '')
    .set('fdesde', fdesde ?? '')
    .set('fhasta', fhasta ?? '')
    return this.api.put(`${baseUrl2}/genera-asiento-caja-tienda`, null, params, API_MESSAGE.GENERATE_CAJA_TIENDA)
  }

  updateTipoCambioVentas(periodo:number , mes:number) {
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    return this.api.put(`${baseUrl2}/actualiza-tipo-cambio`, null, params, API_MESSAGE.UPDATE_TIPO_CAMBIO_VENTAS)
  }

  reprocesarAsiento(sender: {libro:string, periodo:number, mes:number}){
    return this.api.put(`${baseUrl2}/reprocesar/asiento`, sender, null, API_MESSAGE.REPROCESS_ASIENTO)
  }

  reprocesarAsientoTesoreria(sender: {libro:string, periodo:number, mes:number}){
    return this.api.put(`${baseUrl2}/reprocesar/asiento-tesoreria`, sender, null, API_MESSAGE.REPROCESS_ASIENTO_TESORERIA)
  }

  reprocesarAsientoCompras(sender: {libro:string, periodo:number, mes:number}){
    return this.api.put(`${baseUrl2}/reprocesar/asiento-compras`, sender, null, API_MESSAGE.REPROCESS_ASIENTO_COMPRAS)
  }

  reprocesarAsientoCxc(sender: {libro:string, periodo:number, mes:number}){
    return this.api.put(`${urlErp}/asiento-contable/cxc/generar-asientos`, sender, null, API_MESSAGE.REPROCESS_ASIENTO_CXC)
  }

  generarAsientoIngresoProduccion(periodo: number, mes: number, motivo: number) {
    const params = new HttpParams()
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
      .set('motivo', motivo ?? '')
    return this.api.put(`${baseUrl}/generar-asiento-produccion`, null, params, API_MESSAGE.GENERATE_ASIENTO_INGRESO_PRODUCCION)
  }

  generarAsientoSalidaConsumoProduccion(periodo: number, mes: number, motivo: number) {
    const params = new HttpParams()
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
      .set('motivo', motivo ?? '')
    return this.api.put(`${baseUrl}/generar-asiento-consumo`, null, params, API_MESSAGE.GENERATE_ASIENTO_SALIDA_CONSUMO_PRODUCCION)
  }

}
