import { formatDateToDDMMYYYY } from "shared-tsi";
import { ValidarSireRequest } from "../models/validar-sire.request";

export function mapToValidaSireRequest(codpro:string, tdocum:string, nserie:string, numero:number, femisi:string, monto:number): ValidarSireRequest {
    return {
        numRuc: codpro,
        codComp: tdocum,
        numeroSerie: nserie,
        numero: numero,
        fechaEmision: formatDateToDDMMYYYY(femisi),
        monto
    }
}