import { DiferenciaCambioRequest } from "@contabilidad/ajuste-diferencia-cambio/shared/models/diferencia-cambio.request";

export class CuentaAnalisisRequest extends DiferenciaCambioRequest {

    codtana?:number;
    codtana_descri?:string;
    codprov?:string;

}