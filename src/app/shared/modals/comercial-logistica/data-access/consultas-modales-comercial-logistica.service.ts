import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { AnticipoResponse, EtiquetaArticulo, VentaArticuloCliente } from '@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model';
import { urlErp } from '@shared/utils/general/url';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { lastValueFrom, map } from 'rxjs';
import { FACTORES, sumarValores } from 'shared-tsi';
import { ConsultaKardexArticuloFiltro } from '../models/consulta-kardex-articulo-filtro';
import { KardexArticuloResponse } from '../models/comercial-logistica-response.model';
import { SesionService } from 'core-tsi';
import { ConsultaEtiquetasFiltro } from '../models/consulta-etiquetas-filtro';

const baseUrl = `${urlErp}/articulo`

@Injectable({
  providedIn: 'root'
})

export class ConsultasModalesComercialLogisticaService {

  private api = inject(ApiService)

  private readonly sesion = inject(SesionService)

  private splitData(data: any) {
    return (data && typeof data == 'string') ? data.split(',') : []
  }

  getVentaArticuloPorCliente(tipinv: number, codart: string, codsuc: number, fdesde: string, fhasta: string, codcli?: string, limit?: number, offset?: number) {
    const params = new HttpParams()
      .set('tipinv', tipinv ?? '')
      .set('codart', codart ?? '')
      .set('codsuc', codsuc ?? '')
      .set('fdesde', fdesde ?? '')
      .set('fhasta', fhasta ?? '')
      .set('codcli', codcli ?? '')
      .set('limit', limit ?? 100)
      .set('offset', offset ?? 0)
    return this.api.get<VentaArticuloCliente[]>(`${baseUrl}/ventas`, params)
  }

  getEtiquetasByArticulo(tipinv: number, codart: string, codalm: number) {
    const params = new HttpParams()
      .set('tipinv', tipinv ?? '')
      .set('codart', codart ?? '')
      .set('codalm', codalm ?? '')
    return this.api.get<EtiquetaArticulo[]>(`${baseUrl}/sp_help_eqtiquetas`, params).pipe(throwIfEmptyArray())
  }

  getEtiquetasByCodigo(codigo: string, codtit: number, codalm: number, codpro?: string, codmon?: string) {
    const params = new HttpParams()
      .set('codtit', codtit ?? '')
      .set('codalm', codalm ?? '')
      .set('codpro', codpro ?? '')
      .set('codmon', codmon ?? '')
    return this.api.get<any>(`${baseUrl}/etiqueta/${(codigo ?? '')}`, params).pipe(
      map(result => {
        const extraer = result.articuloEtiqueta;
        const salida: EtiquetaArticulo = Object.keys(extraer).reduce((acc, key) => {
          acc[key.toUpperCase()] = extraer[key];
          return acc;
        }, {} as EtiquetaArticulo);
        return salida;
      })
    )
  }

  getArticuloConEtiquetas(tipStock: number, tipinv: number, codalm: number, codart?: string, lote?: string, ancho?: string, nrocarrete?: string, calidad?: string, color?: string, ubica?: number,) {
    const params = new HttpParams()
      .set('tipStock', tipStock ?? '')
      .set('tipinv', tipinv ?? '')
      .set('codalm', codalm ?? '')
      .set('codart', codart ?? '')
      .set('calidad', calidad ?? '')
      .set('color', color ?? '')
      .set('ubica', ubica ?? -1)
      .set('lote', lote ?? -1)
      .set('ancho', ancho ?? '')
      .set('nrocarrete', nrocarrete ?? '')
    return this.api.get<any[]>(`${baseUrl}/etiquetas`, params)
  }

  getArticulosPorClases(tipo: number, tipinv: number, codtit: number, almacenes: string, incstock: boolean,
    codart?: string, descri?: string, femisi?: string, tipcamcab?: number, codmon?: string, incigvcab?: boolean) {
    const params = new HttpParams()
      .set('tipo', tipo ?? '')
      .set('tipinv', tipinv ?? '')
      .set('codtit', codtit ?? '')
      .set('codart', codart ?? '')
      .set('descri', descri ?? '')
      .set('almacenes', almacenes ?? '')
      .set('incstock', incstock ?? '')
      .set('femisi', femisi ?? '')
      .set('tipcamcab', tipcamcab ?? '')
      .set('codmon', codmon ?? '')
      .set('incigvcab', incigvcab ?? '')
    return this.api.get<any[]>(`${baseUrl}/buscar-por-clases`, params).pipe(
      map(result => result.map(re => ({ ...re, codmon: codmon ?? 'PEN', codalm: almacenes, totstock: sumarValores(this.splitData(re.stocks)) })))
    )
  }

  getArticulosWithStockByAlmacen(tipo: number, tipinv: number, codtit: number, almacenes: string, incstock: boolean, anystock: string,
    codart?: string, descri?: string, femisi?: string, tipcamcab?: number, codmon?: string, incigvcab?: boolean, codprov?: string) {
    const params = new HttpParams()
      .set('tipo', tipo ?? '')
      .set('tipinv', tipinv ?? '')
      .set('codtit', codtit ?? '')
      .set('codart', codart ?? '')
      .set('descri', descri ?? '')
      .set('almacenes', almacenes ?? '')
      .set('incstock', incstock ?? '')
      .set('anystock', anystock ?? '')
      .set('femisi', femisi ?? '')
      .set('tipcamcab', tipcamcab ?? '')
      .set('codmon', codmon ?? '')
      .set('incigvcab', incigvcab ?? '')
      .set('codprov', codprov ?? '')

    return this.api.get<any[]>(`${baseUrl}/buscar-por-clases-v3`, params).pipe(
      map(result => result.map(re => {
        const moneda = re.codmon ?? 'PEN'
        const simbolo = moneda == 'USD' ? '$' : moneda == 'PEN' ? 'S/' : ''
        const precioFormateado = Number(re.precio ?? 0).toFixed(2)
        const precioConSimbolo = `${simbolo} ${precioFormateado}`
        return {
          ...re,
          codmon: moneda,
          codalm: almacenes,
          totstock: sumarValores(this.splitData(re.stocks)),
          simbolo,
          precioConSimbolo
        }
      }))
    )
  }

  getArticulosWithStockByAlmacenValidado(tipo: number, tipinv: number, codtit: number, almacenes: string, incstock: boolean, anystock: string,
    codart?: string, descri?: string, femisi?: string, tipcamcab?: number, codmon?: string, incigvcab?: boolean, codprov?: string) {

    const params = new HttpParams()
      .set('tipo', tipo ?? '')
      .set('tipinv', tipinv ?? '')
      .set('codtit', codtit ?? '')
      .set('codart', codart ?? '')
      .set('descri', descri ?? '')
      .set('almacenes', almacenes ?? '')
      .set('incstock', incstock ?? '')
      .set('codmon', codmon ?? '')
      .set('femisi', femisi ?? '')
      .set('tipcamcab', tipcamcab ?? '')
      .set('incigvcab', incigvcab ?? '')
      .set('anyStock', anystock ?? '')
      .set('codprov', codprov ?? '')

    return this.api.get<any[]>(`${baseUrl}/buscar-con-stock`, params).pipe(
      map(result => result.map(re => {
        const moneda = re.codmon ?? 'PEN'
        const simbolo = moneda == 'USD' ? '$' : moneda == 'PEN' ? 'S/.' : ''
        const precioFormateado = Number(re.precio ?? 0).toFixed(2)
        const precioConSimbolo = `${simbolo}${precioFormateado}`
        return {
          ...re,
          codmon: moneda,
          codalm: almacenes,
          totstock: sumarValores(this.splitData(re.stocks)),
          simbolo,
          precioConSimbolo
        }
      }))
    )
  }

  async getStockAlmacenByArticulo(tipinv: number, codart: string, codalm: number): Promise<any[]> {
    const params = new HttpParams()
      .set('codalm', codalm)
    const peticion = this.api.get<any[]>(`${baseUrl}/${tipinv}/${codart}/stock`, params)
    return lastValueFrom(peticion)
  }

  getAnticipos(codcli: string, incigv: string) {
    const params = new HttpParams()
      .set('codcli', codcli ?? '')
      .set('incigv', incigv ?? '')
    return this.api.get<AnticipoResponse[]>(`${urlErp}/control-anticipos/sp000_saca_saldo_dcta106_codcli`, params).pipe(
      map(result => result.map(item => ({ ...item, aplicar: item.saldo })))
    )
  }

  getTipoControlStock() {
    const params = new HttpParams()
      .set('activo', true)
    return this.api.get<any[]>(`${urlErp}/tipo-control-stock/buscar`, params)
      .pipe(throwIfEmptyArray())
  }

  getKardexByArticulo(sender: ConsultaKardexArticuloFiltro) {
    let params = new HttpParams()
    const mes = sender.mes == -1 ? '' : sender.mes == 0 ? '00' : sender.mes
    const checkTodos = sender.mes == -1 ? true : false
    params = new HttpParams()
      .set('tipinv', sender.tipinv ?? '')
      .set('codart', sender.codart ?? '')
      .set('periodo', sender.periodo ?? '')
      .set('mes', mes)
      .set('codalm', sender.codalm ?? '')
      .set('checkTodos', checkTodos)
      .set('etiqueta', sender.etiqueta ?? '')
      .set('lote', sender.lote ?? '')
    return this.api.get<KardexArticuloResponse>(`${baseUrl}/v2/kardex`, params).pipe(
      map(res => {
        if (res.kardexTotales && (!res.kardex || res.kardex.length == 0)) {
          throw new Error()
        }
        const stockInicial = res.kardexTotales?.stockInicial ?? 0
        let saldocalculado = stockInicial
        let totalIngresos = 0
        let totalSalidas = 0
        const kardexConSaldo = res.kardex?.map(item => {
          const ingreso = item.ingresos ?? 0
          const salida = item.salidas ?? 0
          totalIngresos += ingreso
          totalSalidas += salida
          saldocalculado = saldocalculado + ingreso - salida
          const comprobante = item.series && item.numdoc ? `${item.series} - ${item.numdoc}` : ''
          const almacen = item.codalm && item.almdes ? `${item.codalm} - ${item.almdes}` : ''
          const calidad = item.codcalidad && item.dcalidad ? `${item.codcalidad} - ${item.dcalidad}` : ''
          const color = item.codcolor && item.dcolor ? `${item.codcolor} - ${item.dcolor}` : ''
          const ubicacion = item.ubica && item.desubica ? `${item.ubica} - ${item.desubica}` : ''
          return {
            ...item,
            almacen,
            comprobante,
            calidad,
            color,
            ubicacion,
            saldocalculado
          }
        })
        return {
          ...res,
          kardex: kardexConSaldo,
          kardexTotales: {
            ...res.kardexTotales,
            ingresos: totalIngresos,
            salidas: totalSalidas
          }
        }
      })
    )
  }

  getResumenEtiquetas(tipinv: number, desart: string) {
    const params = new HttpParams()
      .set('tipinv', tipinv ?? '')
      .set('desart', desart ?? '')
      .set('checkSaldo', 'S')
    return this.api.get<any[]>(`${urlErp}/etiqueta/buscar/resumen-tipinv`, params)
      .pipe(throwIfEmptyArray())
  }

  getResumenAnchoEtiquetas(tipinv: number, codart: string) {
    const params = new HttpParams()
      .set('tipinv', tipinv ?? '')
      .set('codart', codart ?? '')
      .set('ancho', -1)
      .set('checkSaldo', 'S')
    return this.api.get<any[]>(`${urlErp}/etiqueta/buscar/resumen-ancho`, params)
      .pipe(throwIfEmptyArray())
  }

  getArticulosEtiquetas(tipinv: number, codart: string, ancho: number) {
    const params = new HttpParams()
      .set('tipStock', 1)
      .set('tipinv', tipinv ?? '')
      .set('codart', codart ?? '')
      .set('calidad', '')
      .set('color', '')
      .set('codalm', -1)
      .set('ubica', -1)
      .set('ancho', ancho ?? '')
    return this.api.get<any[]>(`${urlErp}/articulo/etiquetas`, params)
      .pipe(throwIfEmptyArray())
  }

  getMovimientosEtiquetas(etiqueta: string, periodo?: number, codalm?: number) {
    let params = new HttpParams()
    if (periodo) params = params.set('periodo', periodo)
    if (codalm) params = params.set('codalm', codalm)
    return this.api.get<any[]>(`${urlErp}/etiqueta/movimientos/${etiqueta}`, params)
      .pipe(throwIfEmptyArray(),
        map((res: any) => {
          const reversed = [...res].reverse()
          let acumulado = reversed[0].ingresos - reversed[0].salidas;
          const result = reversed.map((item, index) => {
            if (index != 0) acumulado += item.ingresos - item.salidas;
            return { ...item, diferenciaIS: acumulado }
          }).reverse()
          return result
        })
      )
  }

  getEtiquetasGeneral(sender: ConsultaEtiquetasFiltro) {
    const params = new HttpParams()
      .set('tipStock', sender.tipStock ?? '')
      .set('codprov', sender.codprov ?? '')
      .set('tipinv', sender.tipinv ?? '')
      .set('etiqueta', sender.etiqueta ?? '')
      .set('codart', sender.codart ?? '')
      .set('calidad', '')
      .set('color', '')
      .set('codalm', sender.codalm ?? '')
      .set('ubica', sender.ubica ?? '')
      .set('lote', sender.lote ?? '')
      .set('ancho', sender.ancho ?? '')
      .set('largo', sender.largo ?? '')
      .set('fdesde', sender.fdesde ?? '')
      .set('fhasta', sender.fhasta ?? '')
      .set('nrocarrete', sender.nrocarrete ?? '')
    return this.api.get<any[]>(`${urlErp}/articulo/etiquetas`, params)
      .pipe(throwIfEmptyArray())
  }

  getUbicaciones() {
    return this.api.get<any>(`${urlErp}/tubicacion/buscar`)
      .pipe(
        throwIfEmptyArray(),
        map((res: any) => res.list)
      )
  }
}