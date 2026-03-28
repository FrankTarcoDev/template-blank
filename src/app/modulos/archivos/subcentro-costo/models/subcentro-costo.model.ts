export class SubcentroCosto {
    id_cia?: any
    tipcli?: string
    codcli?: string
    descri?: string
    tident?: string
    dident?: string
    valident?: boolean
    clase_01?: string
    codtpe?: number
    clases?: ClasesSubcentroCosto[]
    especificaciones?: any[]
    bancos?: any[]
}

export class ClasesSubcentroCosto {
    id_cia?: number
    clase?: number
    desclase?: string
    codigo?: string
    descodigo?: string
}