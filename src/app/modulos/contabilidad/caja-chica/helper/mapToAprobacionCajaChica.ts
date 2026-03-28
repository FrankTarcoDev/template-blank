import { CajaChicaAprobacionRequest } from "../models/caja-chica-aprobacion-request";

export const mapToAprobacionCajaChica = (tipo:number, docume:number, estado:string, message:string): CajaChicaAprobacionRequest => {
    return {
        tipo,
        docume,
        aprobacion: estado,
        comentario: message
    }
}