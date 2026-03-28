import { Component, inject, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { NotificacionStoreService } from 'notifications/data-access/notificacion-store';
import { NotificacionService } from 'notifications/data-access/notificacion.service';
import { configModal } from 'ng-components-tsi';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { environment } from '@environment/environment';

@Component({
  selector: 'app-notificaciones',
  imports: [],
  templateUrl: './notificaciones.component.html',
  styleUrl: './notificaciones.component.scss'
})

export class NotificacionesComponent {

  private notificacionService = inject(NotificacionService)
  private notificacionStoreService = inject(NotificacionStoreService)
  private modalsComercial = inject(ModalsComercialLogisticaService)

  private readonly modal = inject(NgbModal)
  private readonly sesion = inject(SesionService)

  accentColor = environment.production ? '#398bf7' : '#c50048'
  coduser = signal<string>(this.sesion.getSession().coduser)

  _notificacionList = this.notificacionStoreService._notifications

  async openAll() {
    const { MdListNotificacionesComponent } = await import('../md-list-notificaciones/md-list-notificaciones.component')
    this.modal.open(MdListNotificacionesComponent, configModal())
  }

  deleteNotify = (id: number) => {
    this.notificacionService.delete(id).subscribe({
      next: () => this.notificacionStoreService.remove(id)
    })
  }

  openDetails = (numint:number) => this.modalsComercial.openDetalleDocumento(numint, false, true)
}