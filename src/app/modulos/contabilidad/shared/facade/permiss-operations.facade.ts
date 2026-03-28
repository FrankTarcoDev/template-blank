import { computed, inject, Injectable } from "@angular/core";
import { PermissOperationsStore } from "../store/permiss-operations.store";
import { rxResource } from "@angular/core/rxjs-interop";
import { EMPTY } from "rxjs";
import { LibroContableService } from "@contabilidad/configuracion/libros-contables/data-access/libro-contable.service";
import { ValidaPeriodo } from "@contabilidad/configuracion/libros-contables/models/valida-periodo.model";
import { allMesesObj, validarVacioAndNull } from "shared-tsi";
import { ConsultaContabilidad } from "../models/consulta-contabilidad";
import { validaPeriodo } from "@shared/utils/general/validaciones";

@Injectable()
export class PermissOperationsFacade {

    private store = inject(PermissOperationsStore)
    private service = inject(LibroContableService)

    readonly rxValidacion = rxResource({
        request: () => ({
            libro: this.store.libro()
        }),
        loader: ({ request }) => {
            if (!this.store.enableValidacion()) return EMPTY
            if (!this.store.periodo()) return EMPTY
            if (!request.libro) return EMPTY
            return this.service.validatePeriodo(request.libro, this.store.periodo())
        }
    })

    readonly dataLibro = computed<ValidaPeriodo>(() =>
        this.rxValidacion.value() ?? {}
    )

    readonly enabledOperations = computed(() => {
        const data = this.dataLibro()
        const mes = this.store.mes()
        if (data.swacti != 'S') return false
        if (!validarVacioAndNull(mes)) return false
        return data[allMesesObj[mes]?.toLowerCase()] == 'S'
    })

    reload = () => {
        if (!validaPeriodo(this.store.periodo())) return
        this.rxValidacion.reload()
    }

    inverseContext(sender: ConsultaContabilidad) {
        return {
            ...sender, libro: this.store.libro(), periodo: this.store.periodo(), mes: this.store.mes()
        }
    }

    setContext(sender: ConsultaContabilidad) {
        this.store.setContext(sender)
    }

}