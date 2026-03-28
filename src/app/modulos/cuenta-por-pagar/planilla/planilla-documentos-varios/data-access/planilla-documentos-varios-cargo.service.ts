import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { DocumentosVarios } from '../models/detalle-documentos-varios';

const baseUrl = `${urlErp}`
const baseUrlDocVarios = `${baseUrl}/cuentas-por-pagar/planilla-documentos-varios`
@Injectable({
    providedIn: 'root'
})
export class PlanillaDocumentoVariosCargoService {

    private api = inject(ApiService)

    obtener(libro: string, periodo: number, mes: number, secuencia: number) {
        return this.api.get<any>(`${baseUrlDocVarios}/${libro}/${periodo}/${mes}/${secuencia}`)
    }

    save(sender: DocumentosVarios) {
        return this.api.post(`${baseUrlDocVarios}`, sender, null, API_MESSAGE.SAVE_DOCUMENTOS_VARIOS_CARGO)
    }

    calcular(sender: any) {
        return this.api.put(`${baseUrlDocVarios}/calcular`, sender, null, API_MESSAGE.CALCULATE_DOCUMENTOS_VARIOS_CARGO)
    }

    update(sender: DocumentosVarios) {
        return this.api.put(`${baseUrlDocVarios}`, sender, null, API_MESSAGE.UPDATE_DOCUMENTOS_VARIOS_CARGO)
    }

    deleteOperacion(tipdoc: string, numdoc: number) {
        return this.api.delete(`${baseUrl}/prov105/${tipdoc}/${numdoc}`)
    }

    contabilizar(sender: DocumentosVarios) {
        return this.api.put(`${baseUrlDocVarios}/aprobar`, sender, null, API_MESSAGE.ACCOUNT_DOCUMENTOS_VARIOS_CARGO)
    }
}