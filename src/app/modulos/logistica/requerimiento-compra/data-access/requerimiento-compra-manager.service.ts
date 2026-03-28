import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { urlErp } from '../../../../shared/utils/general/url';
import { ApiService } from '../../../../shared/data-access/api.service';
import { SesionService } from 'core-tsi';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { DocumentoPadre } from '@shared/modals/comercial-logistica/features/md-documento-padre/models/documento-padre.model';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/requerimiento-compra`
const baseUrlImportacion = `${urlErp}/importacion-req-compra`

@Injectable({
    providedIn: 'root'
})

export class RequerimientoCompraManagerService {

    private api = inject(ApiService)
    private sesion = inject(SesionService)

    private get codUser() {
        return this.sesion.getCodUser()
    }

    calcular(sender: DocumentosCab): Observable<any> {
        return this.api.put(`${baseUrl}/calcular`, sender, null, API_MESSAGE.CALCULATE_REQUERIMIENTO_COMPRA)
    }

    visar(numint: number): Observable<any> {
        const params = new HttpParams()
            .set('coduser', this.codUser)
        return this.api.put(`${baseUrl}/${numint}/visar`, null, params, API_MESSAGE.VISAR_REQUERIMIENTO_COMPRA)
    }

    visarImportacion (numint: number) {
        const params = new HttpParams()
            .set('coduser', this.codUser)
        return this.api.put(`${baseUrlImportacion}/${numint}/visar`, null, params, API_MESSAGE.VISAR_REQUERIMIENTO_COMPRA_IMPORTACION)
    }

    anular(numint: number) {
        const params = new HttpParams()
            .set('coduser', this.codUser)
        return this.api.put(`${baseUrl}/${numint}/anular`, null, params, API_MESSAGE.ANNULAR_REQUERIMIENTO_COMPRA)
    }

    findPendientes(codpro: string, moneda: string, codsuc: number, femisi: string, periodo: number, mes: number) {
        const params = new HttpParams()
            .set('codpro', codpro ?? '')
            .set('moneda', moneda ?? '')
            .set('codsuc', codsuc ?? '')
            .set('femisi', femisi ?? '')
            .set('periodo', periodo ?? '')
            .set('mes', mes ?? '')
        return this.api.get<DocumentoPadre[]>(`${baseUrl}/buscar/pendientes-aprobados`, params, API_MESSAGE.SEARCH_PENDING_REQUERIMIENTO_COMPRA).pipe(
            map(response => response.map(item => ({ ...item, comprobante: `${item.series} - ${item.numdoc}` })))
        )
    }

    findPendientesImportacion(codpro: string, moneda: string, codsuc: number, femisi: string) {
        const params = new HttpParams()
            .set('codpro', codpro ?? '')
            .set('moneda', moneda ?? '')
            .set('codsuc', codsuc ?? '')
            .set('femisi', femisi ?? '')
        return this.api.get<DocumentoPadre[]>(`${urlErp}/importacion-req-compra/buscar/pendientes-aprobados`, params, API_MESSAGE.SEARCH_PENDING_REQUERIMIENTO_COMPRA_IMPORTACION).pipe(
            map(response => response.map(item => ({ ...item, comprobante: `${item.series} - ${item.numdoc}`, situacdesc: item.situac == 'B' ? 'Visada' : '' })))
        )
    }
}