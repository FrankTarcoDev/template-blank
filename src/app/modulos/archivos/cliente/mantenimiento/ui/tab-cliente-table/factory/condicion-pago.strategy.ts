import { inject, signal } from "@angular/core";
import { ClienteDetalleStrategy } from "./cliente-detalle.strategy";
import { AlertConfirmationService, AlertErrorService, handleErrorsApi, ToastService } from "ng-components-tsi";
import { ClienteDetalleService } from "@archivos/cliente/mantenimiento/data-access/cliente-detalle.service";
import { openCrudModal } from "@archivos/archivos-shared/helpers/open-crud-modal";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { DETALLE_CLIENTE } from "@archivos/cliente/mantenimiento/utils/constantes";

export class CondicionPagoStrategy implements ClienteDetalleStrategy<any> {

    private modalService = inject(NgbModal)
    private clienteDetalleService = inject(ClienteDetalleService)
    private toast = inject(ToastService)
    private alertError = inject(AlertErrorService)
    private alertConfirm = inject(AlertConfirmationService)

    codcli = signal<string | null>(null);
    data = signal<any[]>([]);

    setContext(codcli: string) {
        this.codcli.set(codcli)
    }

    openRegister(): void {
        this.openModal()
    }

    openUpdate(row: any): void {
        this.openModal(row)
    }

    async delete(row: any): Promise<void> {
        const codcli = this.codcli()
        if (!codcli) return

        const ok = await this.alertConfirm.mostrarModalConfirmacion({
            texto: `¿Está seguro de eliminar <b>CONDICIÓN DE PAGO - ${row.codpag}</b>?`, showTextarea: false
        })
        if (!ok) return
        this.clienteDetalleService
            .deleteDetalle(codcli, row.codpag, DETALLE_CLIENTE.CONDICION_PAGO)
            .subscribe({
                next: () => {
                    this.data.update(d => d.filter(x => x.codpag !== row.codpag))
                    this.toast.success('Éxito', 'Se eliminó correctamente.')
                },
                error: e => handleErrorsApi(e, this.alertError)
            })
    }

    private async openModal(row?: any) {
        const { MdRegisterCondicionesComponent } = await import('@cliente/mantenimiento/features/md-register-condiciones/md-register-condiciones.component')
        openCrudModal({
            component: MdRegisterCondicionesComponent,
            data: row,
            init: (instance) => {
                instance.codigosUsados = this.data().map(i => i.codpag)
            },
            updatePredicate: (i, item) => i.codpag === item.codpag
        }, this.modalService, this.data)
    }
}