import { BancoChequeDetalle } from "@cuentas-pagar/planilla/planilla-shared/modals/models/documentos-varios-modal";

export class DocumentosVarios {
    cabecera?: CabeceraDocumentosVarios
    documentos?: DetalleDocumentosVarios[]
    operaciones?: any[]
    totales?: TotalesDocumentosVarios
}

export interface TotalesDocumentosVarios {
    totdocumentos_mn?: number;
    totdocumentos_me?: number;
    totoperaciones_mn?: number;
    totoperaciones_me?: number;
    totdebe01?: number;
    totdebe02?: number;
    tothaber01?: number;
    tothaber02?: number;
    totdiferencia01?: number;
    totdiferencia02?: number;
}

export interface CabeceraDocumentosVarios {
    asiento?: number;
    ucreac?: string;
    uactua?: string;
    nomucreac?: string;
    nomuactua?: string;
    fcreac?: string;
    factua?: string;
    opnumint?: any;
    opnumdoc?: any;
    opseries?: any;
    codcli?: string;
    razonc?: string;
    situacda?: string;
    situacdanombre?: string;
    uaprob?: string;
    faprob?: string;
    id_cia?: number;
    libro?: string;
    deslibro?: string;
    periodo?: number;
    mes?: number;
    secuencia?: number;
    dia?: number;
    codcob?: any;
    femisi?: string;
    tipcam?: number;
    codsuc?: number;
    codusercrea?: string;
    usuari?: string;
    situac?: string;
    conpag?: any;
    tipmon?: string;
    extorno?: null;
    deposito?: number;
    swretencion?: string;
    swchkajuscen?: string;
    concepto?: string;
    concep?: string;
    codban?: string;
    referencia?: string;
    girara?: string;
    tippla?: number;
    swacti?: string;
    numcaja?: null;
    codflu?: number;
    coduni?: number;
    desflu?: string;
    desuni?: string;
    observ?: string;
    hcreac?: string;
    hactua?: string;
    haprob?: string;
    nomuaprob?: string;
    observaprob?: string;
    desban?: string;
}


export interface DetalleDocumentosVarios {
    item?: number;
    id_cia?: number;
    tipdoc?: string;
    tipdocAbrevi?: string;
    series?: string;
    numdoc?: number;
    libro?: string;
    periodo?: number;
    mes?: number;
    secuencia?: number;
    codcli?: string;
    femisi?: string;
    fvenci?: string;
    refere?: string;
    tipmon?: string;
    tipcam?: number;
    importe?: number;
    importemn?: number;
    importeme?: number;
    tcamb01?: number;
    tcamb02?: number;
    impor01?: number;
    impor02?: number;
    codcob?: number;
    comisi?: number;
    codsuc?: number;
    fcreac?: string;
    factua?: string;
    usuari?: string;
    situac?: string;
    cuenta?: string;
    dh?: string;
    codban?: string;
    codven?: number;
    observ?: string;
    tipcan?: number;
    refere02?: string;
    operac?: string;
    codacep?: string;
    tipo?: number;
    docu?: number;
    doc_razonc?: string;
    codflu?: string;
    coduni?: string;
    desflu?: string;
    desuni?: string;
    doc_codcli?: string;
    desban?: string;
    cuentacta?: string;
    numintref?: number;
    tipdocre?: number;
    seriesre?: string;
    numdocre?: number;
    femisire?: string;
    concep?: string;
    concepori?: string;
    codclir?: string;
    codenv?: number;
    tipodocu?: string;

    disabledcodcli?: boolean;
    disabledcodflu?: boolean;
    disabledcoduni?: boolean;
    bancoChequeDetalle?: BancoChequeDetalle;
}