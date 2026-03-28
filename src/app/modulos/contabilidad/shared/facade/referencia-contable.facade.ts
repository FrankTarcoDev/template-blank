import { inject, Injectable } from "@angular/core";
import { ReferenciaContableStore } from "../store/referencia-contable.store";
import { Cliente } from "@archivos/cliente/mantenimiento/models/cliente.model";

@Injectable()
export class ReferenciaContableFacade {

    private referenciaContableStore = inject(ReferenciaContableStore)

    onClienteRef = (cliente: Cliente) => {
        this.referenciaContableStore.onClienteRef(cliente)
    }

    disabledClienteRef = (disabled: boolean) => {
        this.referenciaContableStore.disabledClienteRef(disabled)
    }

    changeSedeClienteRef = () => {
        this.referenciaContableStore.changeSede()
    }

}