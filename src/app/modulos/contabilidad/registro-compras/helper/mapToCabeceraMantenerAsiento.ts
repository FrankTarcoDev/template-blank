import { CabeceraMantenerAsiento } from "@contabilidad/mantener-asiento/models/mantener-asiento-request"

export function mapToCabeceraMantenerAsiento(periodo:number, mes:number, femisi:string, moneda:string, concep:string, tipcam:number | string):CabeceraMantenerAsiento {
    return {
        periodo,
        mes,
        femisi,
        moneda,
        concep,
        tipcam
        }
}