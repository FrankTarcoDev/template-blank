import { Clase } from "@archivos/cliente/mantenimiento/models/cliente-response.model";
import { ClienteDetalleStrategy } from "./cliente-detalle.strategy";
import { inject, signal } from "@angular/core";
import { ModalsArchivosService } from "@archivos/archivos-shared/data-access/modals-archivos.service";
import { ARCHIVOS_TYPE } from "@archivos/archivos-shared/utils/constantes-mantenimientos";
import { ubigeoResolver } from "@archivos/archivos-shared/helpers/ubigeo-resolver";
import { ClienteDetalleService } from "@archivos/cliente/mantenimiento/data-access/cliente-detalle.service";
import { DETALLE_CLIENTE } from "@archivos/cliente/mantenimiento/utils/constantes";
import { AlertErrorService, handleErrorsApi, ToastService } from "ng-components-tsi";

export class ClaseStrategy implements ClienteDetalleStrategy<Clase> {

    private modals = inject(ModalsArchivosService)
    private service = inject(ClienteDetalleService)
    private toast = inject(ToastService)
    private alertError = inject(AlertErrorService)

    data = signal<Clase[]>([])
    codcli = signal<string | null>(null)

    setContext(codcli: string) {
        this.codcli.set(codcli)
    }

    openRegister(): void {
        this.modals.openModalClases(ARCHIVOS_TYPE.CLIENTE, this.data(), null, null, r => this.process(r), null, true)
    }

    openUpdate(row: Clase): void {
        if ([14, 15, 16].includes(row.clase)) {
            this.openUbigeo(row)
            return
        }
        this.openRegister()
    }

    delete(row: Clase): void {
        this.service.deleteDetalle(this.codcli(), row.clase.toString(), DETALLE_CLIENTE.CLASES)
            .subscribe({
                next: () => {
                    this.data.update(d => d.filter(x => x.clase !== row.clase))
                    this.toast.success('Éxito', 'Se eliminó correctamente')
                },
                error: e => handleErrorsApi(e, this.alertError)
            })
    }

    private process({ accion, sender }: any) {
        accion == 1
            ? this.data.update(d => [...d, sender])
            : this.data.update(d => d.map(x => x.clase === sender.clase ? sender : x))
    }

    private openUbigeo(row: Clase) {
        this.modals.openUbigeo(
            this.data(),
            r => ubigeoResolver(r, this.data),
            row
        )
    }
}