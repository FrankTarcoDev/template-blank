export class ProvisionObligacionesRequest {
    cabecera?: CabeceraProvisionObligacionesRequest;
    documentos?: DetalleProvisionObligacionesRequest[];
}

export class CabeceraProvisionObligacionesRequest {

    concep?: string;
    libro?: string;
    mes?: number;
    dia?: number;
    periodo?: number;
    situac?: string;
    situacda?:string;
    tipcam?: number | string;
    tipmon?: string;
    fcreac?: string;
    factua?: string;
    femisi?: string;
    codsuc?: number;
    secuencia?: number;
    uaprob?: string;
    numcaja?: number;

}

export class DetalleProvisionObligacionesRequest {
    item?:number;
    dh?: string;
    cuenta?: string;
    tipdoc?: string;
    series?: string;
    numdoc?: number;
    libro?: string;
    periodo?: string;
    mes?: string;
    secuencia?: string;
    codcli?: string;
    codacep?: string;
    femisi?: string;
    fvenci?: string;
    refere?: string;
    refere02?: string;
    codban?: string;
    concep?: string;
    importe?: number;
    mediopago?: number;
    tipdep?: number;
    tipcan?: number;
    tipmon?: string;
    tipcam?: number | string;
    tcamb01?: string;
    tcamb02?: string;
    tipo?: string;
    docu?: string;
    importemn?: number;
    importeme?: number;
    impor01?: number;
    impor02?: number;
    codcob?: string;
    comisi?: string;
    codsuc?: string;
    fcreac?: string;
    factua?: string;
    doc_codcli?: string;
    doc_razonc?: string;
    doc_moneda?: string;
    doc_importe?: number;
    doc_saldo?: number;
    doc_femisi?: string;
    doc_fvenci?: string;
    doc_serie?: string;
    codclir?: string;
    codenv?: string;
}