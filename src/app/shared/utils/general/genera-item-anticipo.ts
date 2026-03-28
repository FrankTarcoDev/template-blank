import { DecimalPipe } from "@angular/common"
import { AnticipoResponse } from "@shared/models/comercial-logistica/anticipo-response.model"
import { AnticipoDetalle } from "@shared/models/comercial-logistica/detalle-anticipo.model"
import { DetalleDocumentosCab } from "@shared/models/comercial-logistica/models-comercial-logistica.model"
import { calcularTotal } from "@shared/modulos/comercial-logistica/utils/funciones"
import { cleanNumber, constosEspeciales, formatNumber } from "shared-tsi"

export function generarItemOfAnticipoGenerado(
  data: AnticipoResponse,
  pipe: DecimalPipe,
  cantiFormat: string,
  precioFormat: string,
  size: number,
  codalm?:number
): DetalleDocumentosCab {
  const price = data?.precio
  const cantiClean = cleanNumber(1)
  const preuniClean = cleanNumber(price?.precio)
  const descu1Clean = cleanNumber(price?.desc01)
  const descu2Clean = cleanNumber(price?.desc02)
  const descu3Clean = cleanNumber(price?.desc03)
  const descu4Clean = cleanNumber(price?.desc04)
  const largoClean = cleanNumber('')
  const piezaClean = cleanNumber('')

  const totalClean = data.total
    ? cleanNumber(data.total)
    : calcularTotal(
      cantiClean,
      preuniClean,
      descu1Clean,
      descu2Clean,
      descu3Clean,
      descu4Clean
    )
  const costoClean = cleanNumber(0)
  const tipcamClean = cleanNumber(0)

  const newInsert: DetalleDocumentosCab = {
    positi: size + 1,
    tipinv: data.tipinv,
    codart: data.codart,
    desart: data.descri,
    codalm: codalm,
    stock: data.stock,
    undmed: data.coduni,
    codund: data.coduni,
    cantid: formatNumber(pipe, cantiClean, cantiFormat),
    preuni: formatNumber(pipe, preuniClean, precioFormat),
    pordes1: formatNumber(pipe, descu1Clean),
    pordes2: formatNumber(pipe, descu2Clean),
    pordes3: formatNumber(pipe, descu3Clean),
    pordes4: formatNumber(pipe, descu4Clean),
    observ: data.glosaFacturacionDefecto,
    etiqueta: '',
    disabledEtiqueta: false,
    codadd01: '',
    descodadd01: '',
    codadd02: '',
    descodadd02: '',
    lote: '',
    modpre: data.precio? data.precio.modpre : 'S',
    tipafec: '',
    dtipafec: '',
    tara: '',
    combina: '',
    empalme: '',
    proart: data.proart,
    consto: data.consto,
    largo: formatNumber(pipe, largoClean),
    piezas: formatNumber(pipe, piezaClean),
    total: totalClean,
    tipcam: formatNumber(pipe, tipcamClean, '1.3-3'),
    costo: formatNumber(pipe, costoClean),
    glosa: '',
    disabledcantid: true,
    disabledlargo: true,
    disabledpiezas: true
  }
  return newInsert
}
export function generarItemDetalleOfAnticipo(
  data: AnticipoDetalle,
  pipe: DecimalPipe,
  cantiFormat: string,
  precioFormat: string,
  size: number
): DetalleDocumentosCab {
  const cantiClean = cleanNumber(data.cantid)
  const preuniClean = cleanNumber(data.preuni)
  const descu1Clean = cleanNumber(data.pordes1)
  const descu2Clean = cleanNumber(data.pordes2)
  const descu3Clean = cleanNumber(data.pordes3)
  const descu4Clean = cleanNumber(data.pordes4)
  const largoClean = cleanNumber(data.largo)
  const piezaClean = cleanNumber(data.piezas)

  const totalClean = data.total
    ? cleanNumber(data.total)
    : calcularTotal(
      cantiClean,
      preuniClean,
      descu1Clean,
      descu2Clean,
      descu3Clean,
      descu4Clean
    )
  const costoClean = cleanNumber(0)
  const tipcamClean = cleanNumber(0)

  const validaConsto = constosEspeciales.includes(data.consto)
  const newInsert: DetalleDocumentosCab = {
    positi: data.positi ? data.positi : size + 2,
    tipinv: data.tipinv,
    codart: data.codart,
    desart: data.desart,
    codalm: data.codalm,
    stock: data.stock,
    undmed: data.codund,
    codund: data.codund,
    cantid: formatNumber(pipe, cantiClean, cantiFormat),
    preuni: formatNumber(pipe, preuniClean, precioFormat),
    pordes1: formatNumber(pipe, descu1Clean),
    pordes2: formatNumber(pipe, descu2Clean),
    pordes3: formatNumber(pipe, descu3Clean),
    pordes4: formatNumber(pipe, descu4Clean),
    observ: '',
    glossext: data.glossext,
    etiqueta: data.etiqueta,
    disabledEtiqueta: data.etiqueta ? true : false,
    codadd01: data.codadd01,
    descodadd01: data.descodadd01,
    codadd02: data.codadd02,
    descodadd02: data.descodadd02,
    lote: data.lote,
    ancho: data.ancho,
    fvenci: data.fvenci,
    modpre: 'S',
    acabado: data.acabado,
    nrocarrete: data.nrocarrete,
    motor: data.motor,
    chasis: data.chasis,
    tipafec: '',
    dtipafec: '',
    tara: '',
    combina: data.combina,
    empalme: data.empalme,
    proart: data.proart,
    consto: data.consto,
    largo: formatNumber(pipe, largoClean),
    piezas: formatNumber(pipe, piezaClean),
    total: totalClean,
    tipcam: formatNumber(pipe, tipcamClean, '1.3-3'),
    costo: formatNumber(pipe, costoClean),
    glosa: '',
    disabledcantid: validaConsto,
    disabledlargo: !validaConsto,
    disabledpiezas: !validaConsto,
    refnumint: data.opnumdoc,
    refnumite: data.opnumite,
    opcargo: data.opcargo,
    mondescue:'0.00'
  }
  return newInsert
}