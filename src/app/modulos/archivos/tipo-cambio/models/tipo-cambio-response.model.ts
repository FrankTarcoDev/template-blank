
export class TipoCambioResponse {
    list?: TipoCambioListResponse[]
    message?: string
    status?: number
}

export class TipoCambioListResponse {
    compra?: number
    desmon?: string
    factua?: string
    fcompra?: number
    fcreac?: string
    fecha?: string
    fventa?: number
    hmoneda?: string
    moneda?: string
    usuari?: string
    venta?: number
}

export class TipoCambioImportSunatResponse {
    compra?: number
    dia?: string
    fecha?: string
    mensaje?: string
    venta?: number
}