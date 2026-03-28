import { inject, Injectable } from "@angular/core";
import { PlanCuentas } from "@archivos/plan-cuentas/models/plan-cuentas-model";
import { CentroCostoResponse } from "@contabilidad/configuracion/centro-costo/models/centro-costo-response.model";
import { ContabilidadStore } from "@contabilidad/shared/store/contabilidad.store";

@Injectable()
export class MdRegistroComprasSireFacade {

    private contabilidadStore = inject(ContabilidadStore)

    onCuenta(cuenta: PlanCuentas) {
        this.contabilidadStore.onCuenta(cuenta)
    }

    onCentroCosto(ccosto: CentroCostoResponse) {
        this.contabilidadStore.onCcosto(ccosto)
    }

    disabledCuenta(disabled: boolean) {
        this.contabilidadStore.disableCuenta(disabled)
    }

    disabledCcosto(disabled: boolean) {
        this.contabilidadStore.disabledCcosto(disabled)
    }

}