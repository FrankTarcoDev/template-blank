import { MODULO_CONTABILIDAD } from "@contabilidad/accesos";
import { MANTENIMIENTO } from "shared-tsi";

export const pathListCompras = `${MODULO_CONTABILIDAD.ACCESOS.REGISTRO_COMPRAS.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REGISTRO_COMPRAS.ROUTE}`
export const pathCompras = `${MODULO_CONTABILIDAD.ACCESOS.REGISTRO_COMPRAS_REGISTRO.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REGISTRO_COMPRAS_REGISTRO.ROUTE}`

export const pathEditCompras = (numint:string, usecase:MANTENIMIENTO) => {
    const path = usecase == MANTENIMIENTO.CONTABILIZAR ? 'contabilizar' : 'modificar';
    return `${pathCompras}/${path}/${numint}`
}
