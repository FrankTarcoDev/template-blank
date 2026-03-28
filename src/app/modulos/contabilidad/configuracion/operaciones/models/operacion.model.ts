
export class Operacion {
    id_cia?: number
    codban?: number
    descri?: string
    sector?: string
    moneda?: string
    direcc?: string
    clibro?: string
    cuenta?: string
    codsunat?: string
    situac?: number
    usuari?: string
    fcreac?: string
    factua?: string
    cuentacon?: string
    cuentaret?: string
    secuencia?: number
    cuentacta?: string
    cuentacar?: string
    cuentacprot?: string
    cuentacob?: string
    cuentades?: string
    cuentagar?: string
    cuentaord01?: string
    cuentaord02?: string
    cuentaenvios?: string
    filtro?: string
    swacti?: string
    abrevi?: string
    clases?: ClaseOperacion[]
    disabledcuentacon?: boolean
    disabledcuentaret?: boolean
    disabledcuentacta?: boolean
    disabledcuentacar?: boolean
    disabledcuentacprot?: boolean
    disabledcuentacob?: boolean
    disabledcuentades?: boolean
    disabledcuentagar?: boolean
    disabledcuentaord01?: boolean
    disabledcuentaord02?: boolean
    disabledcuentaenvios?: boolean
    disabledcodsunat?: boolean
}

export class ClaseOperacion {
    id_cia?: number
    codban?: string
    clase?: number
    codigo?: string
    vreal?: number
    vstrg?: string
    vchar?: string
    vdate?: string
    vtime?: string
    ventero?: number
    codusercrea?: string
    coduseractu?: string
    fcreac?: string
    factua?: string
    claseDesc?: string
    codigoDesc?: string
}