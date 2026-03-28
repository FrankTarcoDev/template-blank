import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { urlErp } from '../utils/general/url';
import { Observable } from 'rxjs';
import { EnvioCorreoRequest } from '../models/envio-correo/envio-correo.request';
import { ApiService } from './api.service';

@Injectable({
    providedIn: 'root'
})

export class EnviarCorreoService {

    private api = inject(ApiService)

    obtenerContactos(codcli: string, activo: boolean): Observable<any> {
        const params = new HttpParams()
            .set('activo', activo)
        return this.api.get(`${urlErp}/cliente/${encodeURIComponent(codcli)}/contactos`, params)
    }

    enviarCorreo(sender: any): Observable<any> {
        return this.api.post(`${urlErp}/general/enviar-correo/cpe`, sender)
    }

    sendCorreoPlanillaCxP(sender: EnvioCorreoRequest): Observable<any> {
        return this.api.post(`${urlErp}/general/enviar-correo/planilla-cxp`, sender)
    }

    sendCorreoPlanillaCxc(sender: any): Observable<any> {
        return this.api.post(`${urlErp}/general/enviar-correo/planilla-cxc`, sender)
    }
}