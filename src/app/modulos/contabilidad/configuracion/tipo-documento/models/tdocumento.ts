export interface TDocumento {
    id_cia?: number;
    codigo?: string;
    descri?: string;
    abrevi?: string;
    dh?: string;
    factor?: number;
    cdocum?: number;
    clibro?: string;
    rinfadi?: string;
    signo?: number;
    situac?: string;
    usuari?: string;
    fcreac?: string;
    factua?: string;
    salectas?: any;
    ctagascolregcom?: number;
    valor?: number;
    swchkcompr010?: string;
    clases?: ClaseTDocumento[];
    clase71Vstrg?: any;
    clase71Ventero?: any;
    clase?: any;
    moneda?: any;
    cuenta?: any;
    clase06?: string;
    boolswchkcompr010?: boolean;
}

export interface ClaseTDocumento {

    id_cia?: number;
    tipdoc?: string;
    clase?: number;
    moneda?: string;
    codigo?: string;
    vreal?: number;
    vstrg?: string;
    vchar?: string;
    vdate?: string;
    vtime?: string;
    ventero?: number;
    codusercrea?: string;
    coduseractu?: string;
    fcreac?: string;
    factua?: string;
    claseDesc?: string;
    codigoDesc?: string;

}