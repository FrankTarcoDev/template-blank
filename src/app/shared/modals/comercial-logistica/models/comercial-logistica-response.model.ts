export class KardexTotales {
    stockInicial?: number
    stockIngresos?: number | null
    stockSalidas?: number | null
    stockFinal?: number
    kardex?: number | null
    ingresos?: number | null
    salidas?: number | null
}

export class KardexList {
    id_cia?: number | null
    locali?: number
    id?: string
    tipdoc?: number
    numint?: number
    numite?: number
    periodo?: number
    codmot?: number
    femisi?: string
    tipinv?: number
    codart?: string
    cantid?: number
    codalm?: number
    almdes?: string
    ingresos?: number | null
    salidas?: number | null
    costot01?: number
    tcos01?: number
    costot02?: number
    tcos02?: number
    fobtot01?: number
    fobtot02?: number
    etiqueta?: string
    opnumdoc?: string | null
    usuari?: string | null
    numdoc?: number
    series?: string
    codcli?: string
    razonc?: string
    desmot?: string
    dtipinv?: string
    desdoc?: string
    desart?: string
    ordcom?: string | null
    numvale?: number | null
    ruc?: string
    codadd01?: string | null
    descodadd01?: string | null
    codadd02?: string | null
    descodadd02?: string | null
    ubica?: string | null
    desubica?: string | null
    lote?: string | null
    nrocarrete?: string | null
    ancho?: number | null
    combina?: string | null
    empalme?: string | null
    diseno?: string | null
    acabado?: string | null
    descri?: string
    codcalidad?: string | null
    dcalidad?: string | null
    codcolor?: string | null
    dcolor?: string | null
}

export class KardexArticuloResponse {
    kardexTotales?: KardexTotales
    kardex?: KardexList[]
}