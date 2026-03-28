import { DiferenciaCambioRequest } from "@contabilidad/ajuste-diferencia-cambio/shared/models/diferencia-cambio.request";

export class DiferenciaCambioCuentaRequest extends DiferenciaCambioRequest {
    cuentas?:string;
}