import { computed, Injectable, signal, WritableSignal } from "@angular/core"
import { PlanCuentas } from "@archivos/plan-cuentas/models/plan-cuentas-model"
import { CentroCostoResponse } from "@contabilidad/configuracion/centro-costo/models/centro-costo-response.model"
import { IContabilidad } from "../models/contabilidad.store.interface"

@Injectable()
export class ContabilidadStore {

    sender = signal<IContabilidad>({})

    cuentaSignal = signal<PlanCuentas | null>(null)
    ccostoSignal = signal<CentroCostoResponse | null>(null)

    enableCcosto = computed(() => this.cuentaSignal()?.ccosto == 'S')
    enableSubccosto = computed(() => this.ccostoSignal()?.succcosto == 'S')
    enableProyecto = computed(() => this.cuentaSignal()?.proyec == 'S')

    onCuenta = (cuenta: PlanCuentas) => {
        this.cuentaSignal.set(cuenta)
    }
    onCcosto = (ccosto: CentroCostoResponse) => this.ccostoSignal.set(ccosto)

    disableCuenta(disabled: boolean) {
        if (!disabled) {
            this.cuentaSignal.set(null)
            this.ccostoSignal.set(null)
            this.sender.update(current => ({
                ...current,
                cuenta:null,
                descuenta:null,
                ccosto: '',
                subcco: '',
                proyec: '',
                desccosto: '',
                desproyec: '',
                dessubcco: '',
                disabledCCosto: false,
                disabledSubcco: false,
                disabledProyec: false,
            }))
        }
    }

    disabledCcosto(disabled: boolean) {
        if (!disabled) {
            this.ccostoSignal.set(null)
            this.sender.update(current => ({
                ...current,
                subcco: '',
                dessubcco: '',
                disabledSubcco: false
            }))
        }
    }

    setCuenta(cuenta: PlanCuentas | null) {
        this.cuentaSignal.set(cuenta)
    }

    setCcosto(ccosto: CentroCostoResponse | null) {
        this.ccostoSignal.set(ccosto)
    }

    initData(data: IContabilidad) {
        this.sender.update(current => ({...current, ...data, 
            disabledCuenta: !!data.cuenta, 
            disabledCCosto: !!data.ccosto, 
            disabledSubcco: !!data.subcco, 
            disabledProyec: !!data.proyec, 
            disabledCtaAlt: !!data.ctaalternativa}) )
    }

}