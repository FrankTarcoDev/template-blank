import { inject, Injectable } from "@angular/core";
import { ModalsContabilidadService } from "@contabilidad/modals/data-access/modals-contabilidad.service";
import { FlujoCajaStore } from "../store/flujo-caja.store";
import { mapToAsientoRequest } from "@contabilidad/mantener-asiento/helper/asiento-mapper";
import { MantenerAsientoRequest } from "@contabilidad/mantener-asiento/models/mantener-asiento-request";

@Injectable()
export class FlujoCajaFacade {

    private modals = inject(ModalsContabilidadService)
    private store = inject(FlujoCajaStore)

    setDataContable(data: MantenerAsientoRequest) {
        this.store.setData(data)
        this.store.activeFlujo(data)
    }

    openFlujoCaja(onResult: (result: boolean) => void, planilla?: string, caja?:string) {
        const {cabecera, detalle} = this.store.data()
        const request = mapToAsientoRequest(cabecera, detalle)
        this.modals.openModalGenerateFlujoCaja((result: boolean) => onResult(result), request, planilla, caja)
    }

}