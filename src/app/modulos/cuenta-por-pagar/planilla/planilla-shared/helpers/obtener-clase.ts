import { keyCxp, mapClaseCxp } from "../utils/constantes";

export function clasePlanillaCxP(key: keyCxp) {
    return mapClaseCxp[key] ?? null
}
