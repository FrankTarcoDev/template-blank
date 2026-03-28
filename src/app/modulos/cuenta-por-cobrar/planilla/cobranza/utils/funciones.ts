import { formatDate } from "shared-tsi";

export function crearFecha(periodo:number, mes:number, dia:number) {

    const fecActual = new Date(periodo, mes - 1, 1);
    const ultimoDiaMes = new Date(periodo, mes, 0).getDate();
    const diaFinal = Math.min(dia, ultimoDiaMes);
    fecActual.setDate(diaFinal);

    return formatDate(fecActual)
}