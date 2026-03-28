import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { urlErp, urlExport, urlReport } from '../../../../shared/utils/general/url';
import { ApiService } from '../../../../shared/data-access/api.service';
import { SesionService } from 'core-tsi';
import { API_MESSAGE } from './api-message';
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { map } from 'rxjs';
import { RecursosService } from '@shared/data-access/recursos.service';

const baseUrl = `${urlErp}/toma-inventario`

@Injectable({
    providedIn: 'root'
})

export class TomaInventarioManagerService {

    private api = inject(ApiService)
    private recursos = inject(RecursosService)
    private sesion = inject(SesionService)

    private get codUser() {
        return this.sesion.getCodUser()
    }

    anular(numint: number) {
        const params = new HttpParams()
            .set('coduser', this.codUser)
        return this.api.put(`${baseUrl}/${numint}/anular-tomainventario-apertura`, null, params, API_MESSAGE.ANNULAR_TOMA_INVENTARIO)
    }

    enviarKardexApertura(numint: number) {
        return this.api.post(`${baseUrl}/envia-kardex/${numint}`, null, null, API_MESSAGE.SEND_KARDEX_TOMA_INVENTARIO_APERTURA)
    }

    enviarKardexMensual(numint: number) {
        return this.api.post(`${baseUrl}/envia-kardex-mensual/${numint}`, null, null, API_MESSAGE.SEND_KARDEX_TOMA_INVENTARIO_MENSUAL)
    }

    findDetalle(numint: number, limit: number, offset: number) {
        const params = new HttpParams()
            .set('limit', limit ? limit : 100)
            .set('offset', offset ? offset : 0)
        return this.api.get<DetalleDocumentosCab[]>(`${baseUrl}/${numint}/detalle`, params, API_MESSAGE.FIND_DETAIS_TOMA_INVENTARIO)
    }

    deleteDetalle(numint: number) {
        const params = new HttpParams()
            .set('numint', numint)
        return this.api.delete(`${baseUrl}/elimina-detalle`, params, API_MESSAGE.DELETE_DETAIS_TOMA_INVENTARIO)
    }

    deleteItemDetalle(numint: number, item: number) {
        return this.api.delete(`${baseUrl}/${numint}/detalle/${item}`, null, API_MESSAGE.DELETE_ITEM_DETAIL_TOMA_INVENTARIO)
    }

    importArticulosDetalleSave(tipinv: number, sender: DocumentosCab) {
        const params = new HttpParams()
            .set('tipinv', tipinv)

        return this.api.post<DocumentosCab>(`${urlReport}/toma-inventario/importar-articulos`, sender, params, API_MESSAGE.IMPORT_ARTICLES_SAVE).pipe(
            map(res => ({ ...res, periodo: this.recursos.getPeriodoActual() })))
    }

    importArticulosDetalleUpdate(tipinv: number, sender: DocumentosCab) {
        const params = new HttpParams()
            .set('tipinv', tipinv)

        return this.api.post<DocumentosCab>(`${urlReport}/toma-inventario/importar-articulos-editar`, sender, params, API_MESSAGE.IMPORT_ARTICLES_UPDATE)
            .pipe(map(res => ({ ...res, periodo: this.recursos.getPeriodoActual() })))
    }

    importDetalleExcel(sender: DocumentosCab) {
        return this.api.post<DocumentosCab>(`${urlExport}/importaExcel/toma-inventario/v2`, sender, null, API_MESSAGE.IMPORT_DETAILS)
    }
}