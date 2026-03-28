export class ArticuloConsultResponse {
    kilosunit?: any
    id_cia?: any
    tipinv?: number
    codart?: string
    descri?: string
    codmar?: string
    codubi?: number
    codprc?: number
    codmod?: number
    modelo?: any
    codobs?: number
    coduni?: string
    codlin?: any
    codori?: any
    codfam?: any
    codbar?: string
    parara?: any
    proart?: string
    consto?: number
    codprv?: string
    nompro?: string
    agrupa?: string
    fmatri?: string
    usuari?: any
    wglosa?: string
    faccon?: number | string
    tusoesp?: number
    tusoing?: number
    diacmm?: number
    cuenta?: any
    conesp?: number
    linea?: any
    proint?: any
    codint?: any
    codope?: number
    situac?: any
    ucreac?: any
    uactua?: string
    nomucreac?: any
    nomuactua?: string
    factua?: string
    fcreac?: string
    codoem?: string
    detraccion?: Detraccion
    codigoClaseFamilia?: any
    codigoClaseSubFamilia?: any
    glosaCotizacionDefecto?: any
    glosaFacturacionDefecto?: any
    glosaOrdpedidoDefecto?: any
    stock?: any
    fstock?: any
    precio?: any
    codigosadd01?: any[]
    codigosadd02?: any[]
    clases?: Clase[]
    claseAlternativos?: any[]
    clasesglobal?: any[]
    imagenes?: any[]
    codigosean?: any[]
    especificaciones?: Especificacion[]
    articuloEtiqueta?: any
    depreciaciones?: any[]
    ctacompras?: any
    ctaventas?: any
    codigoClaseSubSubFamilia?: any
    soloActivos?: boolean
    simpleSearch?: boolean
}

export class Detraccion {
    id_cia?: number
    tipinv?: number
    codart?: string
    tasdet?: any
    tipope?: any
    tipbys?: any
}

export class Clase {
    id_cia?: any
    clase?: number
    desclase?: string
    codigo?: string
    descodigo?: string
}

export class Especificacion {
    id_cia?: any
    tipinv?: any
    codart?: any
    codesp?: number
    descri?: string
    vreal?: number
    vstrg?: any
    vchar?: any
    vdate?: string
    vtime?: any
    ventero?: number
}

export class CostoPromedio {
    id_cia?: number
    tipinv?: number
    codart?: string
    periodo?: number
    costo01?: number
    costo02?: number
    cantid?: number
}

export class ListaPrecios {
    id_cia?: number
    vencom?: number
    codtit?: number
    codund?: any
    codpro?: string
    tipinv?: number
    desart?: any
    codart?: string
    codadd01?: any
    codadd02?: any
    codmon?: string
    precio?: number
    incigv?: string
    modpre?: string
    desc01?: number
    desc02?: number
    desc03?: number
    desc04?: number
    usuari?: any
    porigv?: number
    sku?: string
    desmax?: number
    margen?: number
    otros?: number
    flete?: number
    desmaxmon?: number
    desinc?: number
    precionac?: any
    swacti?: any
    desartcom?: string
    fcreac?: string
    factua?: string
    hcreac?: any
    hactua?: any
    ucreac?: any
    uactua?: any
    nomucreac?: any
    nomuactua?: any
    tmpStock?: any
    simbolo?: string
    destit?: string
}

export class FactoresTipo {
    id_cia?: any
    tipo?: number
    codfac?: string
    nomfac?: string
    vreal?: number
    vstrg?: any
    vdate?: any
    vtime?: any
    ventero?: number
    cuenta?: string
    dh?: any
    situac?: any
    usuari?: any
    fcreac?: any
    factua?: any
    uactua?: any
}

export class StockAlmacen {
    id_cia?: any
    tipinv?: number
    codalm?: number
    almacen?: string
    stockFisico?: number
    stockComprometido?: number
    stockDisponible?: number
    stockPorRecibir?: number
    stockImportacion?: number
}

export const RESET_SENDER: Partial<ArticuloConsultResponse> = {
    simpleSearch: true,
    codart: null,
    descri: null,
    coduni: null,
    fmatri: null,
    consto: null,
    faccon: null,
    agrupa: null,
    conesp: null
}
