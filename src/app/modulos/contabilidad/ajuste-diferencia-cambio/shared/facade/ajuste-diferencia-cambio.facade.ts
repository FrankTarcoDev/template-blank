import { inject, Injectable } from "@angular/core";
import { AsientoCierreService } from "@contabilidad/asiento-cierre/data-access/asiento-cierre.service";
import { extractYMD } from "@contabilidad/shared/utils/funciones";
import { firstValueFrom } from "rxjs";
import { allMesesObj, to } from "shared-tsi";

@Injectable()
export class AjusteDiferenciaCambioFacade {

    private asientoCierreService = inject(AsientoCierreService)

    getTextConfirm = (fecha:string, subtitle:string = 'el asiento de diferencia de cambio') => {
        const fec = extractYMD(fecha)
        return `¿Está seguro de reiniciar ${subtitle} del <b>${fec.year}</b> y mes <b>${allMesesObj[fec.month]}</b>? 
        Se borrará todo lo generado y comenzará nuevamente.`
    }

    validaReboot(fecha: string) {
        const fec = extractYMD(fecha)
        if (!fec) return 'La fecha de emisión no es válida.'
        return null
    }

    async reboot(libro: string, fecha:string) {
        const fec = extractYMD(fecha)
        const [error, result] = await to(firstValueFrom(this.asientoCierreService.reboot(libro, fec.year, fec.month)));
        if (error) return { ok: false, error }
        return { ok: true, result }
    }
}