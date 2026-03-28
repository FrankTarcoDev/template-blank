import { IDetraccion } from "../models/detraccion.store.interface";
import { DocumentoRegistroCompras } from "../models/registro-compras-request";
import { INCLUYE_DETRACCION } from "../utils/constantes";

export function mapToDetraccionStore(c: DocumentoRegistroCompras): IDetraccion {
    const { periodo, mes, codpro, tident, dident, razon, moneda, tdocum, tdetrac, clasBYS, clasTOperac, impdetrac, fdetrac, ddetrac, swafeccion } = c
    if(!INCLUYE_DETRACCION.includes(swafeccion)) return null
    return {
        tdetrac,
        clasTOperac,
        clasBYS,
        impdetrac,
        fdetrac,
        ddetrac,
        provadq: true,
        codpro,
        razonc: razon,
        tident,
        dident,
        periodo: `${periodo}${mes?.toString().padStart(2, '0')}`,
        moneda,
        tipcomp: tdocum
    }
}
