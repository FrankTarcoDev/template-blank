export interface PlanillaCxcResponse {
    id_cia?: number;
    libro?: string;
    deslibro?: string;
    periodo?: number;
    mes?: number;
    secuencia?: number;
    dia?: number;
    codcob?: string;
    femisi?: string;
    tipcam?: number;
    codsuc?: number;
    fcreac?: string;
    factua?: string;
    codusercrea?: string;
    codusercreaNombres?: string;
    usuari?: string;
    usuariNombres?: string;
    situac?: string;
    conpag?: string;
    tipmon?: string;
    extorno?: string;
    deposito?: string;
    tippla?: number;
    numcaja?: string;
    concep?: string;
    swchkajuscen?: string;
    girara?: string;
    referencia?: string;
    swacti?: string;
    tipo?: string;
    docume?: string;
    codflu?: string;
    coduni?: string;
    desflu?: string;
    desuni?: string;
    codban?: string;
    desban?: string;

    //AUXILIAR
    planilla?:string
}