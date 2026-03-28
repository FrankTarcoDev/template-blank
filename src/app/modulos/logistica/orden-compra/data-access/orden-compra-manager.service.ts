import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { urlErp } from '../../../../shared/utils/general/url';
import { ApiService } from '../../../../shared/data-access/api.service';
import { SesionService } from 'core-tsi';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { DocumentoPadre } from '@shared/modals/comercial-logistica/features/md-documento-padre/models/documento-padre.model';
import { API_MESSAGE } from './api-message';
import { ClaseAprobacion } from '@shared/modulos/comercial-logistica/models/clases-aprobacion';

const baseUrl = `${urlErp}/orden-compra`
const baseUrlImportacion = `${urlErp}/importacion-orden-compra`

@Injectable({
    providedIn: 'root'
})

export class OrdenCompraManagerService {

    private api = inject(ApiService)
    private sesion = inject(SesionService)

    private get codUser() {
        return this.sesion.getCodUser()
    }

    calcular(sender: DocumentosCab): Observable<any> {
        return this.api.put(`${baseUrl}/calcular`, sender, null, API_MESSAGE.CALCULATE_ORDEN_COMPRA)
    }

    visar(numint: number): Observable<any> {
        const params = new HttpParams()
            .set('coduser', this.codUser)
        return this.api.put(`${baseUrl}/${numint}/visar`, null, params, API_MESSAGE.VISAR_ORDEN_COMPRA)
    }

    visarImportacion(numint: number) {
        const params = new HttpParams()
            .set('coduser', this.codUser)
        return this.api.put(`${baseUrlImportacion}/${numint}/visar`, null, params, API_MESSAGE.VISAR_ORDEN_COMPRA)
    }

    aprobar(numint: number) {
        const params = new HttpParams()
            .set('coduser', this.codUser)
        return this.api.put(`${urlErp}/orden-compra/${numint}/aprobar`, null, params, API_MESSAGE.APPROVE_ORDEN_COMPRA)
    }

    desaprobar(numint: number) {
        const params = new HttpParams()
            .set('coduser', this.codUser)
        return this.api.put(`${urlErp}/orden-compra/${numint}/desaprobar`, null, params, API_MESSAGE.DISAPPROVE_ORDEN_COMPRA)
    }

    anular(numint: number, comentario: string) {
        const params = new HttpParams()
            .set('coduser', this.codUser)
            .set('comentario', comentario)
        return this.api.put(`${baseUrl}/${numint}/anular`, null, params, API_MESSAGE.ANNULAR_ORDEN_COMPRA)
    }

    cerrar(numint: number) {
        return this.api.put(`${baseUrl}/${numint}/cerrar`, null, null, API_MESSAGE.CLOSE_ORDEN_COMPRA)
    }

    enviarCorreo(sender: any) {
        return this.api.post(`${urlErp}/general/enviar-correo/orden-compra`, sender, null, API_MESSAGE.SEND_CORREO_ORDEN_COMPRA)
    }

    findClasesAprobacion(numint: number) {
        const params = new HttpParams()
            .set('numint', numint)
        return this.api.get<ClaseAprobacion[]>(`${urlErp}/documento-aprobacion-clase/buscar`, params, API_MESSAGE.SEARCH_CLASSES_APPROVE_ORDEN_COMPRA)
    }

    updateClaseAprobacion(sender: ClaseAprobacion): Observable<any> {
        return this.api.put(`${urlErp}/documento-aprobacion-clase`, sender)
    }

    findPendientes(codcli: string, moneda: string, codsuc: number, femisi: string, periodo: number, mes: number, destin: number, codmot?: number, regcomMode?: boolean, situacda?: string, swcompr?: string) {
        let params = new HttpParams()
            .set('codcli', codcli ?? '')
            .set('moneda', moneda ?? '')
            .set('codsuc', codsuc ?? '')
            .set('femisi', femisi ?? '')
            .set('periodo', periodo ?? '')
            .set('mes', mes ?? '')
            .set('destin', destin ?? '')
            .set('codmot', codmot ?? '')

        if (regcomMode) {
            params = params
                .set('situacda', situacda ?? '')
                .set('swcompr', swcompr ?? '');
        }

        return this.api.get<DocumentoPadre[]>(`${baseUrl}/buscar/pendientes-aprobados`, params, API_MESSAGE.SEARCH_PENDING_ORDEN_COMPRA).pipe(
            map(response => response.map(item => ({ ...item, comprobante: `${item.series} - ${item.numdoc}` })))
        )
    }
}