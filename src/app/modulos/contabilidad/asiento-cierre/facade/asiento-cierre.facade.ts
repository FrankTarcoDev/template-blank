import { inject, Injectable } from "@angular/core";
import { extractYMD } from "@contabilidad/shared/utils/funciones";
import { firstValueFrom } from "rxjs";
import { allMesesObj, to } from "shared-tsi";
import { AsientoCierreRequest } from "../models/asiento-cierre.request";
import { AsientoCierreService } from "../data-access/asiento-cierre.service";

@Injectable()
export class AsientoCierreFacade {

    private service = inject(AsientoCierreService)

    async generate(sender:AsientoCierreRequest){
        const [error, result] = await to(firstValueFrom(this.service.generateCierre(sender)));
        if (error) return { ok: false, error }
        return { ok: true, result }
    }

    async generateCustom(sender:AsientoCierreRequest){
        const [error, result] = await to(firstValueFrom(this.service.generateCierreCustom(sender)));
        if (error) return { ok: false, error }
        return { ok: true, result }
    }
    
    getTextConfirm = (fecha: string) => {
        const fec = extractYMD(fecha)
        return `¿Está seguro de reiniciar el asiento de cierre del <b>${fec.year}</b> y mes <b>${allMesesObj[fec.month]}</b>? 
            Se borrará todo lo generado y comenzará nuevamente.`
    }

    validaReboot(fecha: string) {
        const fec = extractYMD(fecha)
        if (!fec) return 'La fecha de emisión no es válida.'
        return null
    }

    async reboot(fecha: string) {
        const fec = extractYMD(fecha)
        const [error, result] = await to(firstValueFrom(this.service.rebootCierre(fec.year)));
        if (error) return { ok: false, error }
        return { ok: true, result }
    }

}