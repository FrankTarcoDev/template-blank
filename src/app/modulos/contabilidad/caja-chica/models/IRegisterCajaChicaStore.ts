export interface IRegisterCajaChicaStore {

    tipo?: number;
    docume?: number;
    usuari?: string;
    nomuser?:string;
    libro?: string;
    codper?: string;
    personal?:string;
    ccosto?: string;
    ccostoDesc?:string
    tippago?: number;
    concep?: string;
    asiento?: number;
    moneda?: string;
    tcambio?: number | string;
    motivo?: number;
    ctapago?: string;
    fcreac?: string;
    femisi?: string;
    fondo?: number | string;
    // aproba?: string;
    aprobado?: string;
    mes?: number;
    periodo?: number;
    uaprob?: string;
    codarea?: number;
    codclir?: string;
    codenv?: number;
    situac?:number;
    disabledper?: boolean;
    disabledccosto?:boolean
}