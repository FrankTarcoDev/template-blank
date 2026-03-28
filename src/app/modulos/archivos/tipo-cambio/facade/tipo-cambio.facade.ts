import { inject, Injectable } from "@angular/core";
import { TipoCambioService } from "../data-access/tipo-cambio.service";
import { to } from "shared-tsi";
import { firstValueFrom } from "rxjs";

@Injectable()
export class TipoCambioFacade {

    private tcambioService = inject(TipoCambioService)

    async getTipoCambio(fecha: string, moneda: string) {
        const eurosUsecase = moneda == 'EUR'
        const [error, result] = await to(firstValueFrom(this.tcambioService.getTipoCambio(fecha, eurosUsecase)))
        if (error) return { ok: false, error }
        return { ok: true, result }
    }

}