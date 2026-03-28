export class CabeceraPlanilla {
    id_cia?: number;
    libro?: string;
    deslibro?: string;
    periodo?: number;
    mes?: number;
    situac?: string;
    dia?: number;
    fecha?: string;
    moneda?: string;
    concep?: string;
    asiento?: number;
    tipcam?: number;
    coduni?: number;
    desuni?: string;
    codflu?: number;
    desflu?: string;
    disabledUnidad?: boolean;
    disabledFlujo?: boolean;
    femisi?: string;
    doccaja?: number;
    tipmon?: string;
    secuencia?: number;
    codsuc?: number;
    codban?: string | number;
    codcob?: number;
    conpag?: number;
    referencia?: string;
    tippla?: number;
}


export class DisabledList {
    dia?: boolean = false;
    moneda?: boolean = false;
}