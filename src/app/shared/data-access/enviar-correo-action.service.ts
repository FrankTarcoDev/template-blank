import { inject, Injectable } from '@angular/core';
import { EnviarCorreoService } from './enviar-correo.service';
import { EnvioCorreoRequest } from '../models/envio-correo/envio-correo.request';
import { SesionService } from 'core-tsi';
import { AlertService, ToastService } from 'ng-components-tsi';

@Injectable({
  providedIn: 'root'
})

export class EnviarCorreoActionService {

  private enviarCorreoService = inject(EnviarCorreoService)
  private alertService = inject(AlertService)
  private sesion = inject(SesionService)
  private toast = inject(ToastService)

  private get id_cia() {
    return this.sesion.getIdCia()
  }
  
  private readonly ERRORES_SERVICE = [0, 500]

  enviarCxp(sender: EnvioCorreoRequest) {
    sender.id_cia = this.id_cia
    this.enviarCorreoService.sendCorreoPlanillaCxP(sender).subscribe({
      next: () => { this.toast.success('Éxito', 'Se envió el documento correctamente.') },
      error: (err) => this.handleError(err)
    })
  }

  enviarCxc(sender: EnvioCorreoRequest) {
    sender.id_cia = this.id_cia
    this.enviarCorreoService.sendCorreoPlanillaCxc(sender).subscribe({
      next: () => { this.toast.success('Éxito', 'Se envió el documento correctamente.') },
      error: (err) => this.handleError(err)
    })
  }

  handleError(err: any) {
    if (this.ERRORES_SERVICE.includes(err.status)) {
      this.alertService.showErrorAlert('Servicio de envio de planillas no disponible.')
      return
    }
    this.alertService.showErrorAlert(err.error)
  }
}
