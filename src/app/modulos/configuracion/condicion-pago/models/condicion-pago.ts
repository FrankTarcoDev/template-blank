export interface CondicionPago {

    id_cia?: number;
    codpag?: number;
    despag?: string;
    observ?: string | null;
    diaven?: number;
    fcreac?: string;
    factua?: string;
    usuari?: string;
    activo?: boolean;
    swacti?: string | null;
    canjlet?: string;
    cantlet?: number;
    pordes?: number;
    clases?: any[];
    detalle?: any[];
    enviaccta?: boolean;
    defectocanjeletras?: boolean;
    controlfvenci?: boolean;
    obligaDocPadre?: boolean;
    predeterminado?: boolean | null;
    nombreusuario?: string | null;
    esNuevo?: boolean | null;
    permitecancelacionrapida?: boolean | null;
    sincancelacionrapida?: boolean | null;

}