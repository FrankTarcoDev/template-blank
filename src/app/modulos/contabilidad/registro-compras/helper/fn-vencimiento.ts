import { WritableSignal } from "@angular/core"
import { addDays, diffDays } from "@contabilidad/shared/utils/funciones"
import { DocumentoRegistroCompras } from "../models/registro-compras-request"
import { ToastService } from "ng-components-tsi"
import { validarVacioAndNull } from "shared-tsi"

export function blurFechaVenciHelper(fvenci: string, femisi:string, sender:WritableSignal<DocumentoRegistroCompras>, toast:ToastService) {
    const isMenor = fvenci < femisi
    if (isMenor) {
        toast.error('Error','La fecha de vencimiento no puede ser menor a la fecha de emisión')
        sender.update(current => ({ ...current, fvenci: femisi, dias: 0 }))
        return
    }
    
    const dias = diffDays(femisi, fvenci)
    sender.update(current => ({ ...current, dias }))
  }

export function blurDiasHelper(dias: number, femisi:string, sender:WritableSignal<DocumentoRegistroCompras>) {
    const diasVencimiento = (!validarVacioAndNull(dias) || dias < 0) ? 0 : dias
    const fechaVencimiento = addDays(femisi, diasVencimiento)
    sender.update(current => ({ ...current, fvenci: fechaVencimiento, dias: diasVencimiento }))
  }  