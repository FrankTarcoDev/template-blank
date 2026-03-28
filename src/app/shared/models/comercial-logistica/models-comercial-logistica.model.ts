import { ClaseDetalle } from "@shared/modals/comercial-logistica/features/md-clases-detalle/models/clase-detalle.model"

export class DetalleDocumentosCab {
    incigv?: string
    codbar?: string
    cantid?: number | string
    codadd01?: string
    codadd02?: string
    codalm?: number
    codart?: string
    desart?: string
    descodadd01?: string
    descodadd02?: string
    etiqueta?: string
    observ?: string
    pordes1?: number | string
    pordes2?: number | string
    pordes3?: number | string
    pordes4?: number | string
    mondescueitem?: number | string
    mondescue?: number | string
    positi?: number
    preuni?: number | string
    tipinv?: number
    undmed?: string
    codund?: string
    materiales?: MaterialesDetalle[]
    ancho?: number
    stock?: number
    largo?: number | string
    piezas?: number | string
    pieza?: number | string
    costo?: number | string
    tipcam?: number | string
    pesocalc?: number
    tipafec?: string
    destipafec?: string
    tara?: string
    glossext?: string
    consto?: number
    total?: number | string
    lote?: number | string
    fvenci?: string
    modpre?: string
    acabado?: number | string
    nrocarrete?: number | string
    motor?: number | string
    chasis?: number | string
    dtipafec?: string
    combina?: string
    empalme?: string
    proart?: string
    glosa?: string
    refnumint?: number
    refnumite?: number
    opcargo?: any
    disabledEtiqueta?: boolean
    disabledlargo?: boolean
    disabledpiezas?: boolean
    disabledpieza?: boolean
    disabledcantid?: boolean
    disabledAll?: boolean
    disabledacabado?: boolean
    disablednrocarrete?: boolean
    disabledchasis?: boolean
    disabledmotor?: boolean
    femisi?: string
    numint?: number
    numite?: number
    serie?: string
    numero?: number
    tipdoc?: number
    porigv?: string | number
    clases?: ClaseDetalle[]
    codClase?: string
    situacart?: string
    disabledetiqueta?: boolean
    opronumdoc?: string
}

export class MaterialesDetalle {
    positi?: number
    tipinv?: number
    codart?: string
    desart?: string
    codalm?: number
    undmed?: string
    codadd01?: string
    codadd02?: string
    cantid?: number | string
    preuni?: number
    pordes1?: number | string
    pordes2?: number | string
    pordes3?: number | string
    pordes4?: number | string
    observ?: string
    etiqueta?: string
    descodadd01?: string
    descodadd02?: string
    stock?: number | string
    modpre?: string
    codprv?: string
    stockref?: number | string
    fstockref?: string
    coduni?: string
    largo?: number | string
    piezas?: number | string
    consto?: number
    glossext?: string
    disabledEtiqueta?: boolean
    disabledlargo?: boolean
    disabledpiezas?: boolean
    disabledcantid?: boolean
    disabledAll?: boolean
    isMock?: boolean
    fstock?: string
    codund?: string
}

export interface CalcularTotales {
    title?: string
    simbolo?: string
    value?: number
    title2?: string
    value2?: number
    tooltip?: string
    key?: string
    hasRedondeo?: boolean
    isImporteTotal?: boolean
    fixedValue?: number
    showSimbolo?: boolean
}