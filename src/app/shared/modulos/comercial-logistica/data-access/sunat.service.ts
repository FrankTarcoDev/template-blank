import { HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlFE } from '@shared/utils/general/url';
import { SesionService } from 'core-tsi';
import { ApiService } from '@shared/data-access/api.service';

const baseUrl = `${urlFE}/send-sunat`

@Injectable({
    providedIn: 'root',
})

export class SunatService {

    private api = inject(ApiService)

    private sesionService = inject(SesionService)

    private get idCia () {
        return this.sesionService.getIdCia()
    }

    postSunat(
        endpoint: string,
        numint: number
    ): Observable<HttpResponse<any>> {
        const url = `${baseUrl}/${endpoint}/${this.idCia}/${numint}`
        return this.api.post<any>(url, null)
    }

    sendSunat(tipdoc: number, numint: number): Observable<any> {
        let endpoint = this.getEndpoint(tipdoc)
        return this.postSunat(`${endpoint}`, numint)
    }

    updateCdr(tipdoc: number, numint: number): Observable<any> {
        let endpoint = this.getEndpoint(tipdoc)
        return this.postSunat(`upt-cdr/${endpoint}`, numint)
    }

    sendSunatMasivo(tipdoc: number, numints: number[]): Observable<any> {
        const endpoint = this.getEndpoint(tipdoc)
        const url = `${baseUrl}/${endpoint}/${this.idCia}`

        const body = { numints }

        return this.api.post<any>(url, body)
    }

    getEndpoint(tipdoc: number): string {
        switch (tipdoc) {
            case 1: return 'factura'
            case 3: return 'boleta'
            case 7: return 'nota-credito'
            case 8: return 'nota-debito'
            case 20: return 'retencion'
            case 41: return 'percepcion'
            case 102: return 'guia-remision'
            case 799: return 'resumen-boleta'
            case 801: return 'comunicacion-baja'
            default:
                throw new Error('Tipo de documento no soportado')
        }
    }
}
