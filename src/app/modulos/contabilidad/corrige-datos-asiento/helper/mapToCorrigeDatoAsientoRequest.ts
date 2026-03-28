import { DetalleMantenerAsiento } from "@contabilidad/mantener-asiento/models/mantener-asiento-request";
import { CorrigeDatosAsiento } from "../models/corrige-datos-asientos";

export function mapToCorrigeDatoAsientoRequest(data: CorrigeDatosAsiento): DetalleMantenerAsiento {
    const { libro, periodo , mes, asiento, item, sitem, codigo, tdocum, serie, numero, razon} = data
    return {
        libro,
        periodo,
        mes,
        asiento,
        item,
        sitem: sitem?.toString(),
        codigo,
        tdocum,
        serie,
        numero,
        razon
    }
}