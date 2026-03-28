import { keyCxp, mapTableCxp } from "../utils/constantes";

export function configTableCxP(key: keyCxp, withAprobacion: boolean) {
    const map = mapTableCxp[key]
    if (withAprobacion) {
        return map.APROBACION
    }
    return map.NORMAL
}
