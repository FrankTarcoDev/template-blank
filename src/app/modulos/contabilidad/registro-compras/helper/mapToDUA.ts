import { AssignDua } from "@contabilidad/modals/models/assign-dua.model";
import { RegistroComprasResponse } from "../models/registro-compras-response";

export function mapToDUA(data:RegistroComprasResponse):AssignDua {
    const {tipo, docume, nserie, numero, nserieori, numeroori, periodo, mes} = data
    return {
        tipo,
        docume,
        nserie,
        numero,
        nserieori,
        numeroori,
        periodo,
        mes,
        tdocum: '50',
        tdocumori: '50'
    }
}