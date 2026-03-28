import { keyCxp, mapTitleCxp, mapTitleRegisterCxp, mapTitleTableCxp } from "../utils/constantes";

export function titlePlanillaCxP(key: keyCxp) {
    return mapTitleCxp[key] ?? 'Titulo no especificado'
}

export function titleTableCxP(key: keyCxp) {
    return mapTitleTableCxp[key] ?? 'Titulo no especificado'
}


export function titleRegisterCxP(key: keyCxp) {
    return mapTitleRegisterCxp[key] ?? 'Titulo no especificado'
}

