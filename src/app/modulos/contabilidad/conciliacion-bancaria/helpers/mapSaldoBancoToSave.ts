import { cleanNumber } from "shared-tsi";
import { SaldosConciliacion } from "../models/saldos-conciliacion.model";

export function mapSaldoBancoToSave(data:SaldosConciliacion, cuenta:string, periodo:number, mes: number):SaldosConciliacion{

    return {
        debe01: cleanNumber(data.debe01),
        debe02: cleanNumber(data.debe02),
        haber01: cleanNumber(data.haber01),
        haber02: cleanNumber(data.haber02),
        cuenta,
        periodo,
        mes
    }
}