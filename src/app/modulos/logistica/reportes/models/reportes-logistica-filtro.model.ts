export class StockMensualFamiliaKardexUnidadesFisicasFiltro {
    periodo?: number
    mes?: number
    tipinv?: number
    codalm?: number
    codmon?: string
    incCostos?: boolean
    incKilos?: boolean
    incStocks?: number
    incStocksAduana?: number
    clase1?: number
    claseCodigo1?: string
    clase2?: number
    claseCodigo2?: string
    orden?: number
    agrupado?: boolean
    incclase?: string
    codart?: string
    descri?: string
    codadd01?: string
    codadd02?: string
    disabled?: boolean
}

export class ResumenIngresoSalidaMotivosStockValorizadoAlmacenFiltro {
    periodo?: number
    mes?: number
    tipinv?: number
    tipinvDesc?: string
    codalm?: number
    codalmDesc?: string
    tipmon?: string
}

export class GuiaRemisionCanjeadasTransitoFiltro {
    fdesde?: string
    fhasta?: string
    tipo?: number
    codsuc?: number
    tipinv?: number
    moneda?: string
    resumen?: boolean
}

export class EtiquetasActivasClasesFiltro {
    tipinv?: number
    tipinvDesc?: string
    codalm?: number
    codalmDesc?: string
    ubica?: number
    codart?: string
    desart?: string
    codfam?: string
    codlin?: string
    codprv?: string
    despro?: string
    soloActivos?: boolean
    disabledArt?: boolean
    disabledProv?: boolean
}

export class IngresoSalidaMotivosPorMotivoFiltro {
    fdesde?: string
    fhasta?: string
    tipinv?: number
    tipinvDesc?: string
    codalm?: number
    codalmDesc?: string
    tipdoc?: number
    codmot?: number
    costo?: number
    consigna?: string
    id?: string
    agrupa?: number
    resumen?: boolean
}

export class ValorizacionInventariosKardexFiltro {
    fdesde?: string
    fhasta?: string
    codprov?: string
    descri?: string
    codmon?: string
    numint?: number
    soloActivos?: boolean
    disabled?: boolean
}