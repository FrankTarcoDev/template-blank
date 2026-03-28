import { SesionService } from "core-tsi";
import { FACTORES, PERMISOS } from "shared-tsi";

export function getConfiguraciones(sesion: SesionService) {
  return {
    aprobacionPagos: sesion.getPropiedadByKey(PERMISOS.aprobacionDePagos.key),
    descontabiliza: sesion.getPropiedadByKey(PERMISOS.descontabilizarCuentasPagar.key),
    contabiliza: sesion.getPropiedadByKey(PERMISOS.contabilizarCuentasPagar.key),
    conFlujocaja: sesion.getFactorByKey(FACTORES.tieneFlujoDeCaja.key),
    aprobacionCxp: sesion.getFactorByKey(FACTORES.aprobacionDeOperacionesEnCXP.key)
  }
}