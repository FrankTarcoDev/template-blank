import { inject, Injectable, signal } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { HttpParams } from '@angular/common/http';
import { SesionService } from 'core-tsi';
import { DocumentosPendientesTSI } from '@layout/models/documentos-pendientes-tsi';
import { catchError, map, throwError } from 'rxjs';

@Injectable({
    providedIn: 'root'
})

export class DocumentosPendientesTSIService {

    private api = inject(ApiService)
    private sesion = inject(SesionService)
    private ruc = this.sesion.getRuc()

    haveDeudas = signal<boolean>(this.getInitialState())

    findAll() {
        const params = new HttpParams()
            .set("solopendientes", true)
            .set("incdocdes", true)
            .set("ubica", '1')
        return this.api.get<DocumentosPendientesTSI>(`${urlErp}/cliente/${this.ruc}/eecc-master`, params, API_MESSAGE.SEARCH_PENDING_DOCUMENTS).pipe(
            map(res => {
                const lista = res.lista.map(doc => ({ ...doc, comprobante: `${doc.serie} - ${doc.numero}` }))
                this.setHaveDeudas(lista.length > 0)
                return { ...res, lista }
            }),
            catchError(err => {
                this.setHaveDeudas(false)
                return throwError(() => err)
            })
        )
    }

    findGlosaMaster() {
        return this.api.get<any>(`${urlErp}/company/glosa-master/52`, null, API_MESSAGE.FIND_GLOSA_MASTER)
    }

    setHaveDeudas(value: boolean) {
        this.haveDeudas.set(value)
        localStorage.setItem('haveDeudas', String(value))
    }

    getInitialState(): boolean {
        return localStorage.getItem('haveDeudas') != 'false'
    }
}