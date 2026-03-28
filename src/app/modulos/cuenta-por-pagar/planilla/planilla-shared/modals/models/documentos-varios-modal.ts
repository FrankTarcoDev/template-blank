export interface DocumentosVariosModal {
    bancoChequeDetalle?: BancoChequeDetalle | null,
    codban?: string,
    codcli?: string,
    codflu?: string,
    coduni?: string,
    concep?: string,
    cuenta?: string,
    desflu?: string,
    desuni?: string,
    dh?: string,
    doc_razonc?: string,
    femisi?: string,
    femisire?: string,
    fvenci?: string,
    importe?: any,
    importeOriginal?: any,
    item?: number,
    numdoc?: number,
    numdocre?: number,
    numintref?: number,
    refere?: string,
    refere02?: string,
    seriesre?: string,
    tipcan?: number,
    tipdoc?: string,
    destipdoc?:string;
    tipdocre?: number,
    tipmon?: string,
    disabledcodcli?: boolean,
    disabledcodflu?: boolean,
    disabledcoduni?: boolean,
    tipo?: number,
    docu?: number,
    tipodocu?: string
    fecha?: string
}

export interface BancoChequeDetalle {
    situac?: string,
    serie?: string,
    correl?: number,
    codban?: string
}