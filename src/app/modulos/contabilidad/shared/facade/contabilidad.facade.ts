import { inject, Injectable } from "@angular/core";
import { ContabilidadStore } from "../store/contabilidad.store";
import { PlanCuentas } from "@archivos/plan-cuentas/models/plan-cuentas-model";
import { CentroCostoResponse } from "@contabilidad/configuracion/centro-costo/models/centro-costo-response.model";

@Injectable()
export class ContabilidadFacade {

    private readonly store = inject(ContabilidadStore)

    onCuenta(cuenta: PlanCuentas) {
        this.store.onCuenta(cuenta)
    }
    onCentroCosto(ccosto: CentroCostoResponse) {
        this.store.onCcosto(ccosto)
    }

    disabledCuenta(disabled: boolean) {
        this.store.disableCuenta(disabled)
    }

    disabledCcosto(disabled: boolean) {
        this.store.disabledCcosto(disabled)
    }

}