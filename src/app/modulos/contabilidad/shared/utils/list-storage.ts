import { MANTENIMIENTO } from "shared-tsi"
import { ConsultaContabilidad } from "../models/consulta-contabilidad"
import { StorageService } from "core-tsi"

export function setStorageContabilidad(sender:ConsultaContabilidad, usecase:MANTENIMIENTO, id:string ) {
    const construir = { filtros: sender, id, type: usecase == MANTENIMIENTO.REGISTRO ? 'new' : null }
    StorageService.setFiltro(construir)
}