import { Clase } from "@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model"

export class CabeceraPercepcion {
    id_cia?: number
    numint?: number
    serie?: string
    numero?: number
    periodo?: number
    mes?: number
    libro?: string
    asiento?: number
    femisi?: string
    moneda?: string
    tcambio?: number
    tcamb01?: number
    tcamb02?: number
    codigo?: string
    razonc?: string
    cuentaret?: string
    dhret?: string
    cuentaigv?: string
    situac?: string
    fcreac?: string
    factua?: string
    situacfe?: number
    estadofe?: string
    referencia?: string
    observacion?: string
    codcob?: number
    codenv?: number
    direc?: string
    ucreac?: string
    uactua?: string
    tident?: string
    dident?: string
    tipdoc?: number
    codsuc?: number
    preven?: number
}


export class DetallePercepcion {
    positi?: number
    numint?: number
    numite?: number
    numintfac?: number
    serie?: string
    numero?: string
    tdocum?: string
    fdocum?: string
    moneda?: string
    porper?: number
    fcance?: string
    tipcam?: number
    pago?: number
    pago01?: number
    pago02?: number
    percepcion?: number
    percepcion01?: number
    percepcion02?: number
    saldo_percep?: number
    desdoc?: string
}

export class ComprobantePercepcionSend {
    cabecera?: CabeceraPercepcion
    clases?: Clase[]
    detalleP?: DetallePercepcion[]
}
