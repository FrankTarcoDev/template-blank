import { computed, inject, Injectable, signal } from "@angular/core";
import { LibroContable } from "@contabilidad/configuracion/libros-contables/models/libro-contable.model";
import { CabeceraProvisionObligacionesRequest, DetalleProvisionObligacionesRequest } from "@contabilidad/provision-obligaciones/models/provision-obligaciones.request";
import { datatableDetalleProvisionObligaciones } from "@contabilidad/provision-obligaciones/utils/datatable";
import { initPlanilla } from "@cuentas-pagar/planilla/planilla-pago/helper/asignar-defectos";
import { CabeceraPlanilla } from "@cuentas-pagar/planilla/planilla-shared/models/cuenta-cobrar-pagar.request";
import { ESTADOS_PLANILLA } from "@shared/utils/general/constantes-cxc";
import { SesionService } from "core-tsi";
import { FACTORES } from "shared-tsi";

@Injectable()
export class RegisterProvisionObligacionesStore {

    private sesion = inject(SesionService)

    sender = signal<CabeceraPlanilla>({ ...initPlanilla, codsuc: this.sesion.getSucursalSelected() })
    lstLibros = signal<LibroContable[]>([])

    header = datatableDetalleProvisionObligaciones

    details = signal<DetalleProvisionObligacionesRequest[]>([])
    haveDetails = computed(() => this.details().length > 0)
    countDetails = computed(() => this.details().length)

    canApprobe = this.sesion.getFactorByKey(FACTORES.aprobacionDeOperacionesEnCXP.key)
    update = computed(() => !!this.sender()?.asiento )
    disabledAccount = computed(() => {
        const estado = this.sender()?.situacda
        const esAprobado = estado == ESTADOS_PLANILLA.APROBADO
        return this.canApprobe && !esAprobado
    })

    setLibros = (libros: LibroContable[]) => this.lstLibros.set(libros)

    setEstado = (situacda:string) => this.sender.update(current => ({...current, situacda}))

    afterSave = (header: CabeceraProvisionObligacionesRequest) => {
        if (!header) return
        this.sender.update( current => ({...current, situac: header.situac, situacda: header.situacda, asiento: header.secuencia }))
    }

    loadTotal = (header: CabeceraPlanilla, details: DetalleProvisionObligacionesRequest[]) => {
        this.sender.set(header)
        this.details.set(details)
    }

    loadDetails = (details: DetalleProvisionObligacionesRequest[]) => this.details.update(current => [...current, ...details])
    
    updateDetails = (send: DetalleProvisionObligacionesRequest, update:boolean) => {
        this.details.update(current => update ? current.map(it => it.item == send.item ? send : it) : [...current, send] )
    }

    deleteItems = (items: DetalleProvisionObligacionesRequest[]) => {
        const selected = new Set(items.map(s => s.item))
        this.details.update(current => current.filter(it => !selected.has(it.item) ) )
    }

}