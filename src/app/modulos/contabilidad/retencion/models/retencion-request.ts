export class RetencionRequest {
    cabecera?: RetencionCabecera;
    detalle?: RetencionDetalle[];
    id_cia?:number
}

export class RetencionCabecera {
    id_cia?:number;
    serie?: string;
    femisi?: string;
    tcamb01?: number;
    tcamb02?: number;
    moneda?: string;
    cuentaret?: string;
    cuentaigv?: string;
    periodo?: number;
    mes?: number;
    libro?: string;
    codigo?: string;
    razonc?: string;
    numero?: number;
    situac?:number;
    asiento?:number;
    numint?:number;
}

export class RetencionDetalle {
    id_cia?: number;
    numint?: number;
    item?: number;
    tdocum?: string;
    serie?: string;
    numero?: string;
    fdocum?: string;
    pago?: number;
    pago01?: number;
    pago02?: number;
    retencion?: number;
    retencion01?: number;
    retencion02?: number;
    fcreac?: string;
    factua?: string;
}