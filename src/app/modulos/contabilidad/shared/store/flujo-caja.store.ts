import { inject, Injectable, signal } from "@angular/core";
import { MantenerAsientoRequest } from "@contabilidad/mantener-asiento/models/mantener-asiento-request";
import { SesionService } from "core-tsi";
import { FACTORES } from "shared-tsi";

@Injectable()
export class FlujoCajaStore {

    private sesion = inject(SesionService)

    data = signal<MantenerAsientoRequest>({})

    haveFlujocaja = this.sesion.getFactorByKey(FACTORES.tieneFlujoDeCaja.key)
    enableFlujocaja = signal<boolean>(false)

    setData(data: MantenerAsientoRequest) {
        this.data.set(data)
    }

    activeFlujo(data: MantenerAsientoRequest){
        this.enableFlujocaja.set(!!data)
    }

}