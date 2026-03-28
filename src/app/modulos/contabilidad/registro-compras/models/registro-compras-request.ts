import { MantenerAsientoRequest } from "@contabilidad/mantener-asiento/models/mantener-asiento-request";

export interface RegistroComprasRequest {
    documento?:DocumentoRegistroCompras
    asiento?:MantenerAsientoRequest
}

export interface DocumentoRegistroCompras {
    periodo?: number;
    mes?: number;
    usuari?: string;
    libro?: string;
    tipo?: number;
    docume?: number;
    asiento?: number;
    situac?: number;
    codsuc?: number;
    codpro?: string;
    razon?: string;
    tident?: string;
    dident?: string;
    tdocum?: string;
    cuenta?: string;
    dh?: string;
    nserie?: string;
    numero?: string;
    femisi?: string;
    tipcam?: number | string;
    // AUXILIARES
    tipcam01?: number | string;
    tipcam02?: number | string;

    tcamb01?: number
    tcamb02?: number;

    dias?: number;
    fvenci?: string;
    moneda?: string;
    factor?: number;
    bienser?: number;
    motivo?: number;
    swafeccion?: number;
    importe?: number | string;

    //AUXILIAR
    importe01?: number | string;
    importe02?: number | string;
    
    igv?: number | string;

    //AUXILIAR
    igv01?: number | string;
    igv02?: number | string;

    base?: number | string;

    //AUXILIAR
    base01?: number | string;
    base02?: number | string;

    nogravado?: number | string;

    //AUXILIAR
    nogravado01?: number | string;
    nogravado02?: number | string;

    isc?: number | string;

    //AUXILIAR
    isc01?: number | string;
    isc02?: number | string;

    otrtri?: number | string;
    
    //AUXILIAR
    otrtri01?: number | string;
    otrtri02?: number | string;

    icbper?: number | string;
    
    //AUXILIAR
    icbper01?: number | string;
    icbper02?: number | string;

    codclir?: string;
    refere?: string;
    concep?: string;
    ctagasto?: string;
    ccosto?: string;
    subccosto?: string;
    proyec?: string;
    ctaalternativa?: string;
    tdetrac?: number;
    clasTOperac?: string;
    clasBYS?: string;
    impdetrac?: number | string;
    fdetrac?: string;
    ddetrac?: string;
    tdocumori?: string;
    nserieori?: string;
    numeroori?: string;
    femisiori?: string;
    tipoori?: string;
    documeori?: string;
    relacionados?: any;
    documentosOrigen?: any;
    codveh?: number;
    codenv?: number;
    poratri?: number;
    numintref?: number;
    ocomser?: string;
    ocomnum?: number;
    tipcaja?: number;
    doccaja?: number;

    // AUXILIARES
    descuenta?:string;
    desctagasto?:string;
    desccosto?:string;
    dessubcco?:string;
    desproyec?:string;
    desveh?:string;
    desctaalt?:string;

    docfac?:number;

    disabledCuenta?:boolean;
    disabledProveedor?:boolean;
    disabledVeh?:boolean;

    desmot?:string;
    destdocum?:string;

    detalle?:DetalleRegistroCompras[],

    // auxiliar
    tipmon?:string;
}

export class DetalleRegistroCompras{
    id_cia?: number;
    tipo?: number;
    docume?: number;
    numite?: number;
    tipinv?: number;
    codart?: string;
    desart?: string;
    codund?: string;
    cantid?: number;
    preuni?: number;
    pordes1?: number;
    pordes2?: number;
    pordes3?: number;
    pordes4?: number;
    monafe?: number;
    monigv?: number;
    monina?: number;
    monexo?: number;
    importe?: number;
    ctagasto?: string;
    tipafec?: string;
    ccosto?: string;
    proyec?: string;
    swafeccion?: number;
    fcreac?: string;
    ucreac?: string;
    codfam?: any;
    codlin?: any;
    porigv?: any;
    monpercep?: any;
    observ?: any;
    subccosto?: any;
    otrtri?: any;
    factor?:string

}