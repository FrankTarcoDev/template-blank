import { computed, inject, Injectable, signal } from "@angular/core";
import { ClienteManagerService } from "@archivos/cliente-proveedor-shared/data-access/cliente-manager.service";
import { SesionService } from "core-tsi";
import { handleResource } from "ng-components-tsi";
import { extractList, sexos } from "shared-tsi";

@Injectable()
export class MdConsultaClienteRecursosStore {

    private sesion = inject(SesionService)
    private manager = inject(ClienteManagerService)

    identidadesList = this.sesion.getIdentidades()
    sexoList = sexos

    rxRecursos = handleResource(() => this.manager.findAllRecursos())
    lstTPersona = computed(() => extractList(this.rxRecursos.value(), 'personas'))
    lstVendedores = computed(() => extractList(this.rxRecursos.value(), 'vendedores'))
    lstTituloListas = computed(() => extractList(this.rxRecursos.value(), 'tituloListas'))
    lstImpositivos = computed(() => extractList(this.rxRecursos.value(), 'impositivos'))

    textAlerta = 'El código solo permite caracteres alfanuméricos, guion (-), punto (.) y slash (/).'
    textAlertaUpdate = 'Usa el botón Guardar para registrar o editar la información.'
    padding = 'pb-2'

}