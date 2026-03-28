import { computed, inject, Injectable } from "@angular/core";
import { PlanCuentasDetalleService } from "@archivos/plan-cuentas/data-access/plan-cuentas-detalle.service";
import { PlanCuentas } from "@archivos/plan-cuentas/models/plan-cuentas-model";
import { SubcentroCostoResponse } from "@archivos/subcentro-costo/models/subcentro-costo-response.model";
import { CentroCostoResponse } from "@contabilidad/configuracion/centro-costo/models/centro-costo-response.model";
import { TProyectos } from "@contabilidad/configuracion/proyectos/models/TProyectos.model";
import { ContabilidadStore } from "@contabilidad/shared/store/contabilidad.store";
import { handleResource } from "ng-components-tsi";
import { validaArray } from "shared-tsi";

@Injectable()
export class ContabilidadRegComprasStore extends ContabilidadStore {

    private ctaAlternativaService = inject(PlanCuentasDetalleService)

    rxCuentasAlternativas = handleResource(() => this.ctaAlternativaService.findAllCuentasAlternativas(this.cuentaSignal()?.cuenta ?? ''), this.cuentaSignal)
    lstCuentasAlternativas = computed(() => this.rxCuentasAlternativas.value() ?? [])
    enableCuentaAlternativa = computed(() => !validaArray(this.lstCuentasAlternativas()))

    override disableCuenta(disabled: boolean) {
        super.disableCuenta(disabled)
        if (!disabled) {
            this.sender.update(current => ({
                ...current,
                ctaalternativa: '',
                desctaalt: '',
                disabledCtaAlt: false
            }))
        }
    }
    
    setDefectoCtaGasto(c:PlanCuentas){
        this.sender.update(current => ({...current, cuenta: c.cuenta, descuenta: c.nombre, disabledCuenta: !!c }))
        this.setCuenta(c)
    }

    setDefectoCcosto(c:CentroCostoResponse){
        this.sender.update(current => ({...current, ccosto: c.codigo, desccosto: c.descri, disabledCCosto: !!c }))
        this.setCcosto(c)
    }

    setDefectoProyecto(p:TProyectos) {
        this.sender.update(current => ({...current, proyec: p.codigo, desproyec: p.descri, disabledProyec: !!p}) )
    }

    setDefectoSubccosto(s:SubcentroCostoResponse) {
        this.sender.update(current => ({...current, subcco: s.codcli , dessubcco: s.descri, disabledSubcco: !!s}) )
    }
}