import { inject, Injectable } from '@angular/core';
import { AlertFechaEmisionComponent } from '../../shared/ui/alerts/alert-fecha-emision/alert-fecha-emision.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Injectable({ providedIn: 'root' })
export class AlertFechaEmisionService {
    private modalService = inject(NgbModal)

    async mostrarModalFechaEmision(): Promise<string> {
        try {
            const modalRef = this.modalService.open(AlertFechaEmisionComponent, { backdrop: 'static', centered: true })
            return await modalRef.result
        } catch {
            return null
        }
    }
}
