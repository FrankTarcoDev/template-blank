export class RegistroComprasResponse {
    //CAMPOS USADOS PARA JUNTAR DATA
    idListTsi?:string;
    numint?:string;
    serienumero?:string;
    tipodocu?:string;
    serienumerocom?:string;
    // AQUI TERMINA EL JUNTE
    nrolote?: any;
    detalle?: any;
    numintref?: any;
    poratri?: any;
    codveh?: any;
    codenv?: any;
    valorQr?: any;
    id_cia?: any;
    tipo?: number;
    docume?: number;
    fingre?: string;
    periodo?: number;
    mes?: number;
    fdoc?: any;
    concep?: string;
    fecha?: any;
    codpro?: string;
    razon?: string;
    tident?: string;
    dident?: string;
    tdocum?: string;
    nserie?: string;
    numero?: string;
    femisi?: string;
    dias?: number;
    fvenci?: string;
    observa?: any;
    destino?: any;
    moneda?: string;
    factor?: string;
    importe?: number;
    impor01?: number;
    impor02?: number;
    tipcam?: number;
    tcamb01?: number;
    tcamb02?: number;
    codigv?: any;
    porigv?: any;
    base?: number;
    base01?: number;
    base02?: number;
    nogravado?: any;
    nogravado01?: any;
    nogravado02?: any;
    igv?: number;
    igv01?: number;
    igv02?: number;
    libro?: string;
    asiento?: any;
    dh?: string;
    cuenta?: string;
    ccosto?: any;
    proyec?: any;
    situac?: number;
    usuari?: any;
    ucreac?: string;
    fcreac?: string;
    factua?: any;
    ocomser?: any;
    ocomnum?: any;
    tdocumori?: any;
    nserieori?: any;
    numeroori?: any;
    femisiori?: string;
    motivo?: string;
    ddetrac?: any;
    fdetrac?: any;
    impdetrac?: number;
    tdetrac?: any;
    tipcaja?: any;
    doccaja?: any;
    motcaja?: any;
    ctagasto?: any;
    swreg?: any;
    periodop?: any;
    mesp?: any;
    librop?: any;
    asientop?: any;
    swafeccion?: number;
    subccosto?: any;
    monedap?: any;
    importep?: number;
    impor01p?: number;
    impor02p?: number;
    tcambiop?: any;
    ocomtdoc?: any;
    refere?: any;
    refere02?: any;
    codsuc?: number;
    sucursal?: string;
    ctaalternativa?: any;
    codclir?: any;
    isc?: number;
    isc01?: number;
    isc02?: number;
    clasTOperac?: any;
    clasBYS?: any;
    bienser?: any;
    icbper?: number;
    icbper01?: number;
    icbper02?: number;
    otrtri?: number;
    otrtri01?: number;
    otrtri02?: number;
    countadj?: any;
    swmigra?: any;
    relacionados?: any;
    documentosOrigen?: any;
    archivo_zip?: any;
    authorization?: any;
    opnumdoc?: any;
    opseries?: any;
    uactua?: any;
    uconta?: any;
    nomucreac?: string;
    nomuactua?: any;
    nomuconta?: any;
    fconta?: any;
    hcreac?: string;
    hactua?: any;
    hconta?: any;
    reten?: any;
    reten01?: any;
    reten02?: any;
    estado?: any;
    swsire?: any;
    femisicom?: any;
    importecom?: any;
    tipoori?: any;
    documeori?: any;

    //AUXILIARES
    desctagasto?:string;
    desccosto?:string;
    dessubcco?:string;
    desproyec?:string;

    disabledCtagasto?:boolean;
    disabledCCosto?:boolean
    disabledSubcco?:boolean;
    disabledProyec?:boolean;

    errores?:string[]
    valid?:boolean
}

export class RegistroComprasRetencion extends RegistroComprasResponse {
    swreten?:string;
    numeroret?:string;
    serieret?:string
}