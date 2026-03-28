import { effect, inject, Injectable } from "@angular/core";
import { AvisoNotificacionService } from "@layout/service/aviso-notificacion.service";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { configModal, handleResource } from "ng-components-tsi";
import { AvisoVencimiento } from "../models/aviso-vencimiento";

@Injectable()
export class VencimientoFacade {

    private avisoNotificacionService = inject(AvisoNotificacionService)
    
    private readonly modalService = inject(NgbModal)

    rxAvisoNotificacion = handleResource(() => this.avisoNotificacionService.findAll())
    avisosList = new Set<number>()

    constructor() {
        effect(() => {
            const value = this.rxAvisoNotificacion.value()
            if (value) this.openAvisoNotificacion(value)
        })
    }

    async openAvisoNotificacion(avisos: AvisoVencimiento[]) {
        const { MdAvisoNotificacionComponent } = await import('@layout/features/md-aviso-notificacion/md-aviso-notificacion.component')
        for (const aviso of avisos) {
            if (!this.avisosList.has(aviso.id_log)) {
                const modalRef = this.modalService.open(MdAvisoNotificacionComponent, configModal('md'))
                modalRef.componentInstance.avisosList.set([aviso])
                this.avisosList.add(aviso.id_log)
            }
        }
    }
}