export class UbigeoResponse {
    id_cia?: any
    codigo?: string
    departamento?: string
    provincias?: Provincia[]
}

export class Provincia {
    codigo?: string
    provincia?: string
    distritos?: Distrito[]
}

export class Distrito {
    codigo?: string
    distrito?: string
}
