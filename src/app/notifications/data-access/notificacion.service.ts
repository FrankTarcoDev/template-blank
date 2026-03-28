import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { MarkReadNotificacion, NotificacionSocketIO } from 'notifications/models/notificacion-socketio.model';
import { ApiDashboardService } from '@shared/data-access/api-dashboard.service';
import { ApiService } from '@shared/data-access/api.service';
import { urlNotifications } from '@shared/utils/general/url';
import { SesionService } from 'core-tsi';
import { map } from 'rxjs';

const baseUrl = urlNotifications

@Injectable({
  providedIn: 'root'
})

export class NotificacionService {

  private api = inject(ApiService)
  private apiDashboard = inject(ApiDashboardService)
  private sesion = inject(SesionService)

  private get coduser() {
    return this.sesion.getCodUser()
  }

  findAll(soloPendientes: boolean, fdesde?: string, fhasta?: string, limit?: number) {
    let params = new HttpParams()
      .set('userId', this.coduser ?? '')
      .set('soloPendientes', soloPendientes ?? true)

    if (fdesde) params = params.set('fdesde', fdesde ?? '')
    if (fhasta) params = params.set('fhasta', fhasta ?? '')
    if (limit) params = params.set('limit', limit ?? '')
    return this.api.get<NotificacionSocketIO[]>(`${baseUrl}/buscar`, params).pipe(
      map(res => res.map(item => {
        const { fcreac, ...resto } = item
        return { ...resto, fecha: fcreac }
      })))
  }

  markAsRead(sender: MarkReadNotificacion) {
    return this.apiDashboard.put(`${baseUrl}/visto`, sender)
  }

  delete(idNotificacion: number) {
    return this.apiDashboard.delete(`${baseUrl}/${idNotificacion}`)
  }
}
