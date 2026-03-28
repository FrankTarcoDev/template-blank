
export class CentroCostoResponse {
    id_cia?: number
    codigo?: string
    descri?: string
    succcosto?: string
    destino?: string
    destin?: string
    usuari?: string
    fcreac?: string
    factua?: string
    swacti?: string
}

export class CentroCostoRequest extends CentroCostoResponse {
    disabledCodigo?: boolean
    desdestin?: string
    disabledDestin?: boolean
    presup01?: number
    presup02?: number
    boolDestino?: boolean
    boolSubccosto?: boolean
}