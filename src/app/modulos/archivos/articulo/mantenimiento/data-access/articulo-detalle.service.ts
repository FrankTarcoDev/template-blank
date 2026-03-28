import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { EspecificacionConfig, GlosaArticulo } from '../models/articulo.model';
import { ImagenBase64 } from '../models/imagenBase64.model';
import { ApiService } from '@shared/data-access/api.service';
import { ClaseCodigoGenerico } from '@archivos/shared/models/clase-codigo.model';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { allMesesWithApertura } from 'shared-tsi';
import { urlErp } from '@shared/utils/general/url';
import { ArticuloRecursosResponse } from '../models/articulo-recursos-response.model';
import { FactoresTipoResponse } from '../models/articulo-response.model';
import { CostoPromedio, StockAlmacen } from '../models/articulo-consult-response.model';
import { ArticuloFiltro } from '../models/articulo-filtro.model';

const baseUrl = `${urlErp}/articulo`

@Injectable({
    providedIn: 'root'
})

export class ArticuloDetalleService {

    private api = inject(ApiService)

    findAllRecursos(): Observable<ArticuloRecursosResponse> {
        return this.api.get<ArticuloRecursosResponse>(`${urlErp}/general/articulo/recursos`)
    }

    findFactorByTipo(tipo: number): Observable<FactoresTipoResponse[]> {
        let params = new HttpParams()
            .set('tipo', tipo)
        return this.api.get<FactoresTipoResponse[]>(`${urlErp}/tfactor/buscar`, params)
    }

    generateCode(tipinv: number): Observable<string> {
        const params = new HttpParams()
            .set('tipinv', tipinv ?? '')
        return this.api.get<string>(`${baseUrl}/generar-codigo/correlativo`, params).pipe(
            map((response: any) => response.codigo)
        )
    }

    findAllClases(tipinv: number): Observable<ClaseCodigoGenerico[]> {
        return this.api.get<ClaseCodigoGenerico[]>(`${baseUrl}/${tipinv}/clases`)
    }

    findAllClasesCodigos(tipinv: number, clase: number) {
        return this.api.get<ClaseCodigoGenerico[]>(`${baseUrl}/${tipinv}/clases/${clase}/codigos`)
    }

    deleteClase(tipinv: number, codart: string, codclase: string) {
        return this.api.delete(`${baseUrl}/${tipinv}/${codart}/clases/${codclase}`)
    }

    findAllEspecificaciones(tipinv: number): Observable<EspecificacionConfig[]> {
        return this.api.get<EspecificacionConfig[]>(`${baseUrl}/${tipinv}/especificaciones`)
    }

    deleteEspecificacion(tipinv: number, codart: string, codigo: string) {
        return this.api.delete(`${baseUrl}/${tipinv}/${codart}/especificaciones/${codigo}`)
    }

    findImagenes(tipinv: number, codart: string) {
        const params = new HttpParams()
            .set('tipinv', tipinv ?? '')
            .set('codart', codart ?? '')
        return this.api.get<string[]>(`${baseUrl}/v2/imagenes`, params).pipe(
            map(urls => urls.map(url => url.replace('/erp/api/rest/', '/backend-api/')))
        )
    }

    saveImagen(tipinv: number, codart: string, imagenBase64: ImagenBase64) {
        return this.api.post(`${baseUrl}/${tipinv}/${encodeURIComponent(codart)}/imagen`, imagenBase64)
    }

    deleteImagen(tipinv: number, codart: string, codigo: number) {
        return this.api.delete(`${baseUrl}/${tipinv}/${encodeURIComponent(codart)}/imagen/${codigo}`)
    }

    findAllClasesGenericasAlternivas(): Observable<any> {
        return this.api.get(`${urlErp}/clases-genericas/clase-articulos-alternativo/buscar`)
    }

    deleteClaseAlternativa(tipinv: number, codart: string, item: string, codigo: string) {
        const params = new HttpParams()
            .set('codigo', codigo ?? '')
        return this.api.delete(`${baseUrl}/${tipinv}/${codart}/clase-alternativa/${item}`, params)
    }

    findListaPrecios(tipinv: number, codart: string) {
        let params = new HttpParams()
            .set('tipinv', tipinv ?? '')
            .set('codart', codart ?? '')
        return this.api.get<any>(`${urlErp}/lista-precios/list`, params).pipe(
            map(res => res.list.map(item => {
                let totalNeto = (item.precio || 0)
                    * ((100 - (item.desc01 || 0)) / 100)
                    * ((100 - (item.desc02 || 0)) / 100)
                    * ((100 - (item.desc03 || 0)) / 100)
                    * ((100 - (item.desc04 || 0)) / 100)
                return {
                    ...item,
                    total: totalNeto
                }
            }))
        )
    }

    findGlosa(tipinv: number, codart: string, tipo: number) {
        const params = new HttpParams()
            .set('tipo', tipo ?? '')
        return this.api.get(`${urlErp}/articulo-glosa/${tipinv}/${codart}`, params)
    }

    updateGlosa(sender: GlosaArticulo) {
        return this.api.put(`${urlErp}/articulo-glosa`, sender)
    }

    findArticuloByCodigoBarra(codbar: string, codtit: number, codalm: number) {
        const params = new HttpParams()
            .set('codtit', codtit ?? '')
            .set('codalm', codalm ?? '')
        return this.api.get(`${baseUrl}/codigobarra/${codbar}`, params)
    }

    deleteEan(item: number, tipinv: number, codart: string) {
        const params = new HttpParams()
            .set('tipinv', tipinv ?? '')
            .set('codart', codart ?? '')
        return this.api.delete(`${baseUrl}/codigo-ean/${item}`, params)
    }

    findCostoPromedio(tipinv: number, codart: string, periodo: number): Observable<CostoPromedio[]> {
        const params = new HttpParams()
            .set('tipinv', tipinv)
            .set('codart', codart)
            .set('periodo', periodo);

        return this.api.get<CostoPromedio[]>(`${baseUrl}/costos`, params).pipe(
            catchError(() => of([])),
            map((res: CostoPromedio[]) => {
                const dataMap = new Map<number, CostoPromedio>(
                    res.map((item): [number, CostoPromedio] => [Number(item.periodo?.toString().slice(-2)), item])
                )

                return allMesesWithApertura.map(mes => {
                    const data = dataMap.get(mes.codigo)
                    const basePeriodo = Number(`${periodo.toString().slice(0, 4)}${mes.codigo.toString().padStart(2, '0')}`)

                    return {
                        id_cia: data?.id_cia ?? null,
                        tipinv: data?.tipinv ?? tipinv,
                        codart: data?.codart ?? codart,
                        periodo: data?.periodo ?? basePeriodo,
                        costo01: data?.costo01 ?? 0,
                        costo02: data?.costo02 ?? 0,
                        cantid: data?.cantid ?? 0,
                        mes: mes.descri
                    }
                })
            })
        )
    }

    findStockByAlmacen(tipinv: number, codart: string, codalm: number): Observable<StockAlmacen[]> {
        let params = new HttpParams()
            .set('codalm', codalm)
        return this.api.get<StockAlmacen[]>(`${baseUrl}/${tipinv}/${codart}/stock`, params)
    }

    findCotizacionByArticulo(sender: ArticuloFiltro): Observable<any[]> {
        const params = new HttpParams()
            .set('tipinv', sender.tipinv)
            .set('codart', sender.codart)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codcli', sender.codcli)
            .set('codsuc', sender.codsuc)
            .set('situac', sender.situac)
            .set('limit', sender.limit ? sender.limit : 100)
            .set('offset', sender.offset ? sender.offset : 0)
        return this.api.get<any[]>(`${urlErp}/articulo/cotizaciones`, params)
            .pipe(throwIfEmptyArray())
    }

    findVentasByArticulo(sender: ArticuloFiltro): Observable<any[]> {
        const params = new HttpParams()
            .set('tipinv', sender.tipinv ?? '')
            .set('codart', sender.codart ?? '')
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codcli', sender.codcli)
            .set('codsuc', sender.codsuc)
            .set('limit', sender.limit ? sender.limit : 100)
            .set('offset', sender.offset ? sender.offset : 0)
        return this.api.get<any[]>(`${urlErp}/articulo/ventas`, params)
            .pipe(throwIfEmptyArray())
    }

    findComprasByArticulo(sender: ArticuloFiltro): Observable<any[]> {
        const params = new HttpParams()
            .set('tipinv', sender.tipinv)
            .set('codart', sender.codart)
            .set('codsuc', sender.codsuc)
            .set('limit', sender.limit ? sender.limit : 100)
            .set('offset', sender.offset ? sender.offset : 0)
        return this.api.get<any[]>(`${urlErp}/articulo/compras`, params)
    }

    findPreciosProveedorByArticulo(sender: ArticuloFiltro): Observable<any[]> {
        const params = new HttpParams()
            .set('tipinv', sender.tipinv)
            .set('codart', sender.codart)
        return this.api.get<any[]>(`${urlErp}/articulo/lprecios_xprov`, params)
            .pipe(throwIfEmptyArray())
    }

    findComprometidoByArticulo(sender: ArticuloFiltro): Observable<any[]> {
        const params = new HttpParams()
            .set('tipinv', sender.tipinv)
            .set('codart', sender.codart)
            .set('codalm', sender.codalm)
        return this.api.get<any[]>(`${urlErp}/articulo/comprometido`, params)
            .pipe(throwIfEmptyArray())
    }

    findDisponibleByArticulo(sender: ArticuloFiltro): Observable<any[]> {
        const params = new HttpParams()
            .set('tipinv', sender.tipinv)
            .set('codart', sender.codart)
            .set('codalm', sender.codalm)
        return this.api.get<any[]>(`${urlErp}/articulo/stock-disponible`, params)
            .pipe(throwIfEmptyArray())
    }

    findPorRecibirByArticulo(sender: ArticuloFiltro): Observable<any[]> {
        const params = new HttpParams()
            .set('tipinv', sender.tipinv)
            .set('codart', sender.codart)
            .set('codalm', sender.codalm)
        return this.api.get<any[]>(`${urlErp}/articulo/xrecibir`, params)
            .pipe(throwIfEmptyArray())
    }
}
