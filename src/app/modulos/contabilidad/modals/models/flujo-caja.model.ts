export class RegistroFlujoCaja {
    libro?: string;
    periodo?: number;
    mes?: number;
    secuencia?: number;
    item?: number;
    concep?: string;
    codflu?: number;
    coduni?: number;
    tipdep?: string;
    cuenta?: string;
    importe?: number;
    tipmon?: string;
    impor01?: number;
    impor02?: number;
    tcamb01?: number;
    tcamb02?: number;
    situac?: string;
    desflu?: string;
    desuni?: string;
    dh?: string;
    codigo?: string;
    razon?: string;
    serie?: string;
    numero?: string;
    tdocum?: string;
    cajaori?: number;
    disabledFlujo?: boolean;
    disabledUnidad?: boolean;
    tipo?:number;
    docu?:number;
    tipcaja?:number;
    doccaja?:number;
}


export interface FlujoCajaOperacion {
    concepto?: string;
    operacion?: number;
    importe?: number;
    moneda?: string;
    importeMN?: number;
    importeME?: number;
    codflu?: number;
    desflu?: string;
    coduni?: number;
    desuni?: string;
    disabledFlujo?: boolean
    disabledUnidad?: boolean
    cajaori?: number,
    libro?: string,
    periodo?: number,
    mes?: number,
    asiento?: number,
    tipo?:number,
    docume?:number,
    tipcaja?:number,
    doccaja?:number
}