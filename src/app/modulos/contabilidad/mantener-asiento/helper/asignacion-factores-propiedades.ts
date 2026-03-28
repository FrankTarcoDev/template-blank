import { SesionService } from "core-tsi";
import { FACTORES, PERMISOS } from "shared-tsi";

export function getConfiguracionesMantenerAsiento(sesion: SesionService) {
  return {
    descontabilizar: sesion.getPropiedadByKey(PERMISOS.descontabilizarAsiento.key),
    conFlujocaja: sesion.getFactorByKey(FACTORES.tieneFlujoDeCaja.key)
  }
}