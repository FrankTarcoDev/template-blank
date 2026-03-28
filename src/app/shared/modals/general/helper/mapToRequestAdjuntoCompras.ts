import { AdjuntoRequest } from "@shared/models/adjuntos/adjunto-request.model";

export function mapToRequestAdjuntoCompras(dataFile: {nombre:string, formato:string, base64:string}, tipo: number, docume: number):AdjuntoRequest {
    return {
        tipo,
        docume,
        nombre: dataFile.nombre,
        formato: dataFile.formato,
        base64: dataFile.base64
    }
}