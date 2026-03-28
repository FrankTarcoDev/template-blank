import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { urlErp } from '@shared/utils/general/url';
import { ClaseCabecera, Recursos, TipoDocumento } from 'ng-components-tsi';
import { ApiService } from '../api.service';
import { SesionService } from 'core-tsi';
import { DetalleDocumento } from '@shared/models/detalle-documento/documento-response.model';
import { calcularTotal } from '@shared/modulos/comercial-logistica/utils/funciones';

@Injectable({
    providedIn: 'root'
})

export class SharedComercialLogisticaService {

    private api = inject(ApiService)
    private sesion = inject(SesionService)

    findSituacionByTipDoc(tipdoc: number, situaciones?: string): Observable<TipoDocumento[]> {
        let params = new HttpParams()
            .set('tipdoc', tipdoc)
        if (situaciones) {
            params = params.set('situaciones', situaciones)
        }
        return this.api.get<any>(`${urlErp}/situacion/buscar`, params).pipe(
            map(res => res.list || [])
        )
    }

    findAllRecursosByTipoDoc(tipdoc: number, moting: boolean, codmod?: number) {
        let params = new HttpParams()
            .set('codsuc', this.sesion.getSucursalSelected() ?? this.sesion.getSession().codsuc)
            .set('moting', moting)
        if (codmod) params = params.set('codmod', codmod)
        return this.api.get<Recursos>(`${urlErp}/general/recursos/${tipdoc}`, params)
    }

    findAllClasesByTipoDoc(tipdoc: number, soloObligatorios?: boolean, soloEditables?: boolean) {
        const params = new HttpParams()
            .set('soloObligatorios', soloObligatorios ? soloObligatorios : false)
            .set('soloEditables', soloEditables ? soloEditables : false)
        return this.api.get<ClaseCabecera[]>(`${urlErp}/documento-generico/${tipdoc}/clases-cabecera`, params)
    }

    findDetallePendientes(numints: string) {
        const params = new HttpParams()
            .set('numints', numints ?? '')
        return this.api.get<DetalleDocumento[]>(`${urlErp}/documento-generico/detalle-pendiente`, params).pipe(
            map(lista =>
                (lista ?? []).map(det => ({
                    ...det,
                    total: calcularTotal(det.cantid, det.preuni, det.pordes1, det.pordes2, det.pordes3, det.pordes4)
                }))
            )
        )
    }

    alertaVisar(numint: number): Observable<any> {
        return this.api.get(`${urlErp}/cotizacion/alerta-cotizacion/${numint}`)
    }
}
