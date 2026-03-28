import { FactoresListComercial } from "@shared/modulos/comercial-logistica/models/datasender";
import { SesionService } from "core-tsi";
import { createFormatNumber, FACTORES } from "shared-tsi";

export function asignarFactoresAddItemComercial(factores: FactoresListComercial, sesion: SesionService) {
    factores.calidadColor = sesion.getFactorByKey(FACTORES.habilitaCalidadYColor.key) ?? false
    factores.glosaExtendida = sesion.getFactorByKey(FACTORES.habilitaGlosaExtendida.key) ?? false
    factores.cantidad = sesion.getFactorByKey(FACTORES.numeroDeDecimalesParaCantidadEnComercial.key)
    factores.precio = sesion.getFactorByKey(FACTORES.numeroDeDecimalesParaPrecioEnComercial.key)
    factores.validaCostoTCambio = sesion.getFactorByKey(FACTORES.validaCostoYTipoDeCambioDeCotizaciones.key)
    factores.pipeCantidad = createFormatNumber(factores.cantidad)
    factores.pipePrecio = createFormatNumber(factores.precio)
}