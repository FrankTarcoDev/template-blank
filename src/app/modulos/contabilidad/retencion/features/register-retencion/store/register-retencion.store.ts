import { Injectable, signal } from "@angular/core";
import { PlanCuentas } from "@archivos/plan-cuentas/models/plan-cuentas-model";
import { RetencionStore } from "@contabilidad/retencion/models/retencion-store";
import { formatPlanilla } from "shared-tsi";

@Injectable()
export class RegisterRetencionStore {

    readonly data = signal<RetencionStore>({
        moneda:'PEN'
    })

    setTipoCambio(tcambio:string | number) {
        this.data.update( current => ({...current, tcambio}) )
    }

    setInitData(planilla:string, serie:string, femisi:string, tipcam:string | number) {
        const {libro, periodo, mes} = formatPlanilla(planilla)
        this.data.update( current => ({...current, serie, femisi, tcambio: tipcam, libro, periodo, mes: +mes}) )
    }

    setCuentaRet(cuenta: PlanCuentas) {
        if(!cuenta) return
        this.data.update( current => ({...current, cuentaret: cuenta.cuenta, descuentaret: cuenta.nombre, disabledCuentaRet:true}) )
    }

    setCuentaIgv(cuenta: PlanCuentas) {
        if(!cuenta) return
        this.data.update( current => ({...current, cuentaigv: cuenta.cuenta, descuentaigv: cuenta.nombre, disabledCuentaIgv:true}) )
    }
}