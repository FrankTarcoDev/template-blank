import { HeaderDataSender } from "@shared/modulos/comercial-logistica/models/datasender"
import { SesionService } from "core-tsi"
import { CabeceraPercepcion, ComprobantePercepcionSend, DetallePercepcion } from "../models/comprobante-pecepcion.model"

export function generateSenderComprobantePercepcion(
  dataSender: HeaderDataSender,
  detalle: DetallePercepcion[],
  sesion: SesionService,
  totalPercepcion: number,
  numint?: number
): ComprobantePercepcionSend {

  const numintValue = Number(numint) || 0

  const cabecera: CabeceraPercepcion = {
    serie: dataSender.serie,
    femisi: dataSender.femisi,
    moneda: dataSender.codmon,
    codigo: dataSender.codcli,
    razonc: dataSender.razonc,
    dident: dataSender.dident,
    tident: dataSender.tident,
    referencia: dataSender.refere,
    observacion: dataSender.observ,
    codcob: dataSender.codcob,
    direc: dataSender.direc,
    codenv: dataSender.codenv,
    tipdoc: 41,
    tcambio: Number(dataSender.tipcam),
    codsuc: sesion.getSucursalSelected(),
    numint: numintValue,
    preven: totalPercepcion
  }

  const detalleP: DetallePercepcion[] = detalle.map(comp => ({
    numint: numintValue,
    numite: comp.numite,
    numintfac: comp.numintfac,
    moneda: comp.moneda,
    serie: comp.serie,
    numero: comp.numero,
    tdocum: comp.tdocum.toString().padStart(2, '0'),
    fdocum: comp.fdocum,
    porper: comp.porper,
    fcance: comp.fcance,
    tipcam: comp.tipcam,
    pago: comp.pago,
    pago01: comp.pago01,
    pago02: comp.pago02,
    percepcion: comp.percepcion,
    percepcion01: comp.percepcion01,
    percepcion02: comp.percepcion02
  }))

  return {
    cabecera,
    clases: [],
    detalleP
  }
}