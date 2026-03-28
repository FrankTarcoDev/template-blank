import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { desestadoCB, desestadoRD, destipoCB, destipoRD } from '../utils/constantes';
import { urlErp } from '../../../../../shared/utils/general/url';
import { ComunicacionBajaResumenDiarioFiltro } from '../models/comunicacion-baja-resumen-diario-filtro.model';
import { ComunicacionBajaResponse, ResumenDiarioResponse } from '../models/comunicacion-baja-resumen-diario-response.model';
import { ApiService } from '../../../../../shared/data-access/api.service';

@Injectable({
    providedIn: 'root'
})

export class ComunicacionBajaResumenDiarioService {

    private api = inject(ApiService)

    findComunicacionBaja(sender: ComunicacionBajaResumenDiarioFiltro): Observable<ComunicacionBajaResponse[]> {
        const params = new HttpParams()
            .set('estado', sender.estado)
            .set('fgdesde', sender.fgdesde)
            .set('fghasta', sender.fghasta)
            .set('fgenTodos', sender.fgenTodos)
            .set('fedesde', sender.fedesde)
            .set('fehasta', sender.fehasta)
            .set('femiTodos', sender.femiTodos)
            .set('tipo', sender.tipo)
        return this.api.get<ComunicacionBajaResponse[]>(`${urlErp}/fe-comunica-baja-cab/buscar`, params).pipe(
            map(res => res.map(item => ({
                ...item,
                destipo: destipoCB[item.tipo],
                desestado: desestadoCB[item.estado]
            })))
        )
    }

    findResumenDiario(sender: ComunicacionBajaResumenDiarioFiltro): Observable<ResumenDiarioResponse[]> {
        const params = new HttpParams()
            .set('estado', sender.estado)
            .set('fgdesde', sender.fgdesde)
            .set('fghasta', sender.fghasta)
            .set('fgenTodos', sender.fgenTodos)
            .set('fedesde', sender.fedesde)
            .set('fehasta', sender.fehasta)
            .set('femiTodos', sender.femiTodos)
            .set('tipo', sender.tipo)
        return this.api.get<ResumenDiarioResponse[]>(`${urlErp}/fe-resumen-diario-cab/buscar`, params).pipe(
            map(res => res.map(item => ({
                ...item,
                destipo: destipoRD[item.tipo],
                desestado: desestadoRD[item.estado]
            })))
        )
    }

    findResumenDiarioDetalle(idres: number): Observable<any> {
        return this.api.get<any>(`${urlErp}/fe-resumen-diario-cab/${idres}`).pipe(
            map(res => ({
                ...res,
                detalle: res.detalle?.map((item: any) => ({
                    ...item,
                    femisi: res.femisi
                }))
            }))
        )
    }

    findComunicacionBajaDetalle(idbaj: number): Observable<any> {
        return this.api.get<any>(`${urlErp}/fe-comunica-baja-cab/${idbaj}`).pipe(
            map(res => ({
                ...res,
                detalle: res.detalle?.map((item: any) => ({
                    ...item,
                    femisi: res.femisi
                }))
            }))
        )
    }
}
