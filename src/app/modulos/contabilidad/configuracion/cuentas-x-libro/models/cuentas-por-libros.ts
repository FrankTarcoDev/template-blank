export interface CuentasPorLibros {
    id_cia?: number
    motivo?: number
    cuenta?: string
    nombre?: string
    dh?: string
    moneda01?: string
    moneda02?: string
    ccosto?: string
    proyec?: string
    docori?: string
    cajaori?: string
    tcambio?: number
    tproyec?: string
}

export class CuentaPorLibrosSender {
    id_cia?: number
    listcaja?: CuentasPorLibros[]
}