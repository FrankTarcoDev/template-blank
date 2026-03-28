import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { AvisoVencimiento } from 'modulos/dashboard/models/aviso-vencimiento';

@Injectable({
    providedIn: 'root'
})

export class AvisoNotificacionService {

    private api = inject(ApiService)

    findAll() {
        return this.api.get<AvisoVencimiento[]>(`${urlErp}/version/notificar`, null, API_MESSAGE.SEARCH_NOTICE_NOTIFICATION)
    }
}