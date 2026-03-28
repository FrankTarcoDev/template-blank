import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}`
const baseUrlCanjes = `${baseUrl}/cuentas-por-pagar/planilla-canjes`

@Injectable({
    providedIn: 'root'
})
export class PlanillaCanjesService {

    private api = inject(ApiService)

    obtener(libro: string, periodo: number, mes: number, secuencia: number) {
        return this.api.get<any>(`${baseUrlCanjes}/${libro}/${periodo}/${mes}/${secuencia}`)
    }

    save(sender: any) {
        return this.api.post(`${baseUrlCanjes}`, sender, null, API_MESSAGE.SAVE_CANJES)
    }

    update(sender: any) {
        return this.api.put(`${baseUrlCanjes}`, sender, null, API_MESSAGE.UPDATE_CANJES)
    }

    calcular(sender: any) {
        return this.api.put(`${baseUrlCanjes}/calcular`, sender, null, API_MESSAGE.CALCULATE_CANJES)
    }

    deleteOperacion(tipdoc: string, numdoc: number) {
        return this.api.delete(`${baseUrl}/prov105/${tipdoc}/${numdoc}`)
    }

    contabilizar(sender: any) {
        return this.api.put(`${baseUrlCanjes}/aprobar`, sender, null, API_MESSAGE.ACCOUNT_CANJES)
    }
}