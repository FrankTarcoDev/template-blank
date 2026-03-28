import { SesionService } from "core-tsi"
import { createFormatNumber, FACTORES } from "shared-tsi"
import { environment } from "../../../../../environments/environment"
import { FactoresListComercial, FactoresListLogistica } from "@shared/modulos/comercial-logistica/models/datasender"

export function asignarFactoresComercial(factores: FactoresListComercial, sesion: SesionService) {
    factores.cantidad = sesion.getFactorByKey(FACTORES.numeroDeDecimalesParaCantidadEnComercial.key)
    factores.precio = sesion.getFactorByKey(FACTORES.numeroDeDecimalesParaPrecioEnComercial.key)
    factores.descuentos = sesion.getFactorByKey(FACTORES.cantidadDeDescuentoEnComercial.key)
    factores.impresionAuto = sesion.getFactorByKey(FACTORES.impresionLuegoDeRegistrar.key)
    factores.procesoFacturacion = sesion.getFactorByKey(FACTORES.definirTipoDeHerencia.key) // OP
    factores.diaAdicionalFEntregaOP = sesion.getFactorByKey(FACTORES.diasAdicionalesParaFechaDeEntregaDeOrdenesDePedido.key) // OP
    factores.preguntaPorImpresionAgrupadaEnComercial = sesion.getFactorByKey(FACTORES.preguntaPorImpresionAgrupadaEnComercial.key)
    factores.pipeCantidad = createFormatNumber(factores.cantidad)
    factores.pipePrecio = createFormatNumber(factores.precio)
    factores.referenciaContable = sesion.getFactorByKey(FACTORES.requiereReferenciaContable.key)
    factores.production = environment.production
    factores.incluyeFleteSeguroEnComprobanteExportacion = sesion.getFactorByKey(FACTORES.incluyeFleteYSeguroEnComprobanteDeExportacion.key)
    factores.decimalesComercialPrecio = sesion.getFactorByKey(FACTORES.numeroDeDecimalesParaPrecioEnComercial.key)
    factores.impresionDirectaCompVenta = sesion.getFactorByKey(FACTORES.impresionLuegoDeRegistrar.key)
    factores.facPermiteModItmsDocPadreProcesoComercial = sesion.getFactorByKey(FACTORES.permiteModificarItemsDeDocPadreEnComercial.key)
    factores.decimalesComercialPrecio = sesion.getFactorByKey(FACTORES.numeroDeDecimalesParaPrecioEnComercial.key)
    factores.decimalesComercialCantidad = sesion.getFactorByKey(FACTORES.numeroDeDecimalesParaCantidadEnComercial.key)
    factores.igvVenta = sesion.getFactorByKey(FACTORES.valorDeIGVEnVenta.key)
}


export function asignarFactoresLogistica(factores: FactoresListLogistica, sesion: SesionService) {
    factores.cantidad = sesion.getFactorByKey(FACTORES.numeroDeDecimalesParaCantidadEnLogistica.key)
    factores.precio = sesion.getFactorByKey(FACTORES.numeroDeDecimalesParaPrecioEnLogistica.key)
    factores.descuentos = sesion.getFactorByKey(FACTORES.cantidadDeDescuentoEnLogistica.key)
    factores.impresionAuto = sesion.getFactorByKey(FACTORES.impresionLuegoDeRegistrar.key)
    factores.pipeCantidad = createFormatNumber(factores.cantidad)
    factores.pipePrecio = createFormatNumber(factores.precio)
    factores.referenciaContable = sesion.getFactorByKey(FACTORES.requiereReferenciaContable.key)
    factores.production = environment.production
    factores.decimalesPrecio = sesion.getFactorByKey(FACTORES.numeroDeDecimalesParaPrecioEnLogistica.key)
    factores.decimalesCantidad = sesion.getFactorByKey(FACTORES.numeroDeDecimalesParaCantidadEnLogistica.key)
    factores.igvVenta = sesion.getFactorByKey(FACTORES.valorDeIGVEnVenta.key)
    factores.modificaItemsDocPadre = sesion.getFactorByKey(FACTORES.permiteModificarItemsDeDocPadreEnLogistica.key)
}

