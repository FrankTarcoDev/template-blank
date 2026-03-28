import { RegistroComprasGuia } from "../models/registro-compras-guia";

export function mapVincularGuiaToRegistroCompras(tipo:number, docume:number, numint:number):RegistroComprasGuia {
    return {
        tipo,
        docume,
        numint
    }
}