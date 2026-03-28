
export interface ArticuloRecursosResponse {
    controlStocks?: TipoControlStockArticulo[],
    inventarios?: TipoInventarioArticulo[],
    unidades?: UnidadMedidaArticulo[]
}

export interface TipoControlStockArticulo {
    id_cia?: number
    tipo?: number
    descripcion?: string
    observacion?: string
    swacti?: string
}

export interface TipoInventarioArticulo {
    id_cia?: number
    tipinv?: number
    dtipinv?: string
    abrevi?: string
    codsunat?: string
    fcreac?: string
    factua?: string
    usuari?: string
    swacti?: string
    activo?: boolean
    cuenta?: string
    patron?: string
    swdefaul?: string
    clases?: string
}

export interface UnidadMedidaArticulo {
    id_cia?: number
    coduni?: string
    desuni?: string
    codsunat?: string
    abrevi?: string
    undmedco?: string
    codiso?: string
    fcreac?: string
    factua?: string
    usuari?: string
    activo?: boolean
}