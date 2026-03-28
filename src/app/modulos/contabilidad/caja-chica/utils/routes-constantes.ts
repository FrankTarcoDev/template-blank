import { MODULO_CONTABILIDAD } from "@contabilidad/accesos";

export const pathListCajaChica = `${MODULO_CONTABILIDAD.ACCESOS.CAJA_CHICA.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.CAJA_CHICA.ROUTE}`
export const pathRegCajaChica = `${MODULO_CONTABILIDAD.ACCESOS.CAJA_CHICA_REGISTRO.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.CAJA_CHICA_REGISTRO.ROUTE}`

export const pathEditCajaChica = (numint: string) => `${pathRegCajaChica}/modificar/${numint}`

export const pathAccountCajaChica = (numint: string) => `${pathRegCajaChica}/contabilizar/${numint}`