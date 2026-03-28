import { DecimalPipe } from "@angular/common";
import { calcularTotal } from "../utils/funciones";
import { cleanNumber, constosEspeciales, formatNumber, validaArray } from "shared-tsi";
import { DetalleDocumentosCab, MaterialesDetalle } from "@shared/models/comercial-logistica/models-comercial-logistica.model";
import { GLOSA_COTIZACION, GLOSA_FACTURACION, GLOSA_ORDEN_PEDIDO, keyDocumento } from "../utils/constantes";
import { ClaseDetalle } from "@shared/modals/comercial-logistica/features/md-clases-detalle/models/clase-detalle.model";

export function generarItemDetalleOfInput(
  res: any,
  row: DetalleDocumentosCab,
  pipe: DecimalPipe,
  cantiFormat: string,
  precioFormat: string,
  size: number,
  keyDocumento?: string,
  disableExtra: boolean = true
): DetalleDocumentosCab {
  const keyDoc = keyDocumento as keyDocumento

  let glosa = GLOSA_ORDEN_PEDIDO.includes(keyDoc)
    ? res.glosaOrdpedidoDefecto
    : GLOSA_COTIZACION.includes(keyDoc)
      ? res.glosaCotizacionDefecto
      : GLOSA_FACTURACION.includes(keyDoc)
        ? res.glosaFacturacionDefecto
        : null

  const precioClean = cleanNumber(res.precio?.precio ?? 0)
  const cantidadClean = 1

  const descu1Clean = cleanNumber(res.precio?.desc01 ?? 0)
  const descu2Clean = cleanNumber(res.precio?.desc02 ?? 0)
  const descu3Clean = cleanNumber(res.precio?.desc03 ?? 0)
  const descu4Clean = cleanNumber(res.precio?.desc04 ?? 0)
  const mondescueClean = cleanNumber(0)
  const mondescueitemClean = cleanNumber(0)

  const totalClean = res.total
    ? cleanNumber(res.total)
    : calcularTotal(
      precioClean,
      cantidadClean,
      descu1Clean,
      descu2Clean,
      descu3Clean,
      descu4Clean
    )
  const costoClean = cleanNumber(res.costo)
  const tipcamClean = cleanNumber(res.tipcamart)

  const validaConsto = constosEspeciales.includes(res.consto)
  const newInsert: DetalleDocumentosCab = {
    positi: res.positi ? res.positi : size + 2,
    tipinv: res.tipinv,
    codart: res.codart,
    desart: res.descri,
    codalm: row.codalm,
    stock: res.stock,
    undmed: res.coduni,
    codund: res.coduni,
    cantid: formatNumber(pipe, cantidadClean, cantiFormat),
    preuni: formatNumber(pipe, precioClean, precioFormat),
    pordes1: formatNumber(pipe, descu1Clean),
    pordes2: formatNumber(pipe, descu2Clean),
    pordes3: formatNumber(pipe, descu3Clean),
    pordes4: formatNumber(pipe, descu4Clean),
    mondescue: formatNumber(pipe, mondescueClean),
    mondescueitem: formatNumber(pipe, mondescueitemClean),
    observ: glosa,
    glossext: res.glossext,
    etiqueta: res.etiqueta,
    disabledEtiqueta: res.disabledEtiqueta,
    codadd01: res.codadd01,
    codadd02: res.codadd02,
    descodadd01: res.descalidad,
    descodadd02: res.descolor,
    lote: res.lote,
    ancho: res.ancho,
    fvenci: res.fvenci,
    modpre: res.modpre,
    acabado: res.acabado,
    nrocarrete: res.nrocarrete,
    motor: res.motor,
    chasis: res.chasis,
    tipafec: '',
    dtipafec: '',
    tara: '',
    combina: res.combina,
    empalme: res.empalme,
    proart: res.proart,
    consto: res.consto,
    largo: formatNumber(pipe, 1),
    piezas: formatNumber(pipe, 1),
    pieza: formatNumber(pipe, 1),
    total: totalClean,
    tipcam: formatNumber(pipe, tipcamClean, '1.3-3'),
    costo: formatNumber(pipe, costoClean),
    glosa: res.glosa,
    disabledcantid: validaConsto,
    disabledlargo: !validaConsto,
    disabledpiezas: !validaConsto,
    disabledpieza: !validaConsto,
    disabledchasis: disableExtra,
    disablednrocarrete: disableExtra,
    disabledacabado: disableExtra,
    disabledmotor: disableExtra,
    opronumdoc: res.opronumdoc
  }
  return newInsert
}

export function generarMaterialOfInput(
  res: any,
  material: any,
  pipe: DecimalPipe,
  cantiFormat: string,
  size: number
): MaterialesDetalle {
  const cantidadClean = 1
  const validaConsto = constosEspeciales.includes(res.consto)
  const newMaterial: MaterialesDetalle = {
    positi: res.positi ? res.positi : size + 1,
    tipinv: res.tipinv,
    codart: res.codart,
    desart: res.descri,
    codalm: material.codalm,
    stock: res.stock,
    undmed: res.coduni,
    cantid: formatNumber(pipe, cantidadClean, cantiFormat),
    pordes1: formatNumber(pipe, cleanNumber(material.pordes1 || 0)),
    pordes2: formatNumber(pipe, cleanNumber(material.pordes2 || 0)),
    pordes3: formatNumber(pipe, cleanNumber(material.pordes3 || 0)),
    pordes4: formatNumber(pipe, cleanNumber(material.pordes4 || 0)),
    etiqueta: res.etiqueta || "",
    observ: res.glosa || null,
    glossext: res.glossext || "",
    largo: formatNumber(pipe, 1),
    piezas: formatNumber(pipe, 1),
    consto: res.consto,
    disabledcantid: validaConsto,
    disabledlargo: !validaConsto,
    disabledpiezas: !validaConsto
  }
  return newMaterial
}

export function generarItemDetalleOfModal(
  data: any,
  pipe: DecimalPipe,
  cantiFormat: string,
  precioFormat: string,
  size: number,
  disabledExtra: boolean = true,
  clases?: ClaseDetalle[]
): DetalleDocumentosCab {
  const cantiClean = cleanNumber(data.canti)
  const preuniClean = cleanNumber(data.preven)
  const descu1Clean = cleanNumber(data.descu1)
  const descu2Clean = cleanNumber(data.descu2)
  const descu3Clean = cleanNumber(data.descu3)
  const descu4Clean = cleanNumber(data.descu4)
  const mondescueClean = cleanNumber(data.mondescue)
  const mondescueitemClean = cleanNumber(data.mondescueitem)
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
  const costoClean = cleanNumber(data.costo)
  const tipcamClean = cleanNumber(data.tipcamart)

  const validaConsto = constosEspeciales.includes(data.consto)
  const newInsert: DetalleDocumentosCab = {
    positi: data.positi ? data.positi : size + 2,
    tipinv: data.tipinv,
    codart: data.codart,
    desart: data.desart,
    codalm: data.codalm,
    stock: data.stock,
    undmed: data.coduni,
    codund: data.coduni,
    cantid: formatNumber(pipe, cantiClean, cantiFormat),
    preuni: formatNumber(pipe, preuniClean, precioFormat),
    pordes1: formatNumber(pipe, descu1Clean),
    pordes2: formatNumber(pipe, descu2Clean),
    pordes3: formatNumber(pipe, descu3Clean),
    pordes4: formatNumber(pipe, descu4Clean),
    mondescue: formatNumber(pipe, mondescueClean),
    mondescueitem: formatNumber(pipe, mondescueitemClean),
    observ: data.glosa ? data.glosa : null,
    glossext: data.glossext,
    etiqueta: data.etiqueta,
    disabledEtiqueta: data.disabledEtiqueta,
    codadd01: data.codadd01,
    codadd02: data.codadd02,
    descodadd01: data.descalidad,
    descodadd02: data.descolor,
    lote: data.lote,
    ancho: data.ancho,
    fvenci: data.fvenci,
    modpre: data.modpre,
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
    pieza: formatNumber(pipe, piezaClean),
    total: totalClean,
    tipcam: formatNumber(pipe, tipcamClean, '1.3-3'),
    costo: formatNumber(pipe, costoClean),
    glosa: data.glosa,
    disabledcantid: validaConsto,
    disabledlargo: !validaConsto,
    disabledpiezas: !validaConsto,
    disabledpieza: !validaConsto,
    disabledchasis: disabledExtra,
    disablednrocarrete: disabledExtra,
    disabledacabado: disabledExtra,
    disabledmotor: disabledExtra,
    ...(validaArray(clases) && { clases: clases }),
    disabledetiqueta: data.disabledEtiqueta,
    opronumdoc: data.opronumdoc
  }
  return newInsert
}

export function generarMaterialOfModal(
  data: any,
  selectedRow: { materiales?: any[] },
  pipe: DecimalPipe,
  cantiFormat: string,
): MaterialesDetalle {
  const positi = (selectedRow.materiales?.length || 0) + 1

  const cantiClean = cleanNumber(data.canti)
  const descu1Clean = cleanNumber(data.descu1)
  const descu2Clean = cleanNumber(data.descu2)
  const descu3Clean = cleanNumber(data.descu3)
  const descu4Clean = cleanNumber(data.descu4)
  const largoClean = cleanNumber(data.largo)
  const piezaClean = cleanNumber(data.piezas)

  const formatIfPipe = (value: number, format: string) =>
    pipe ? formatNumber(pipe, value, format) : value

  const validaConsto = constosEspeciales.includes(data.consto)
  return {
    positi,
    tipinv: data.tipinv,
    codart: data.codart,
    desart: data.desart,
    codalm: data.codalm,
    undmed: data.coduni,
    cantid: formatIfPipe(cantiClean, cantiFormat),
    pordes1: formatNumber(pipe, descu1Clean),
    pordes2: formatNumber(pipe, descu2Clean),
    pordes3: formatNumber(pipe, descu3Clean),
    pordes4: formatNumber(pipe, descu4Clean),
    observ: data.glosa || null,
    etiqueta: data.etiqueta || '',
    stock: data.stock || 0,
    largo: formatNumber(pipe, largoClean),
    piezas: formatNumber(pipe, piezaClean),
    consto: data.consto || 0,
    glossext: data.glossext || '',
    disabledcantid: validaConsto,
    disabledlargo: !validaConsto,
    disabledpiezas: !validaConsto,
    fstock: data.fstock,
    fstockref: data.fstock
  }
}

export function generarItemsDetalleMasivo(
  registros: any[],
  pipe: DecimalPipe,
  cantiFormat: string,
  precioFormat: string,
  currentSize: number,
  clases?: ClaseDetalle[]
): DetalleDocumentosCab[] {
  return registros.map((data, index) => {
    const cantiClean = cleanNumber(data.canti || data.cantid || 0)
    const preuniClean = cleanNumber(data.preven || data.preuni || data.precio?.precio || 0)
    const descu1Clean = cleanNumber(data.descu1 || data.pordes1 || 0)
    const descu2Clean = cleanNumber(data.descu2 || data.pordes2 || 0)
    const descu3Clean = cleanNumber(data.descu3 || data.pordes3 || 0)
    const descu4Clean = cleanNumber(data.descu4 || data.pordes4 || 0)
    const mondescueClean = cleanNumber(data.mondescue || 0)
    const largoClean = cleanNumber(data.largo || 0)
    const piezaClean = cleanNumber(data.piezas || data.pieza || 0)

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
    const costoClean = cleanNumber(data.costo || data.costoprom || 0)
    const tipcamClean = cleanNumber(data.tipcamart || data.tipcam || 0)

    const validaConsto = constosEspeciales.includes(data.consto || '')
    const newInsert: DetalleDocumentosCab = {
      positi: data.positi ? data.positi : currentSize + index + 1,
      tipinv: data.tipinv || 1,
      codart: data.codart,
      desart: data.desart || data.descri || data.nombre,
      codalm: data.codalm || data.codAlmacen || 1,
      stock: data.stock,
      undmed: data.undmed || data.codUnidadMedida || data.coduni || 'UND',
      codund: data.undmed || data.codUnidadMedida || data.coduni || 'UND',
      cantid: formatNumber(pipe, cantiClean, cantiFormat),
      preuni: formatNumber(pipe, preuniClean, precioFormat),
      pordes1: formatNumber(pipe, descu1Clean),
      pordes2: formatNumber(pipe, descu2Clean),
      pordes3: formatNumber(pipe, descu3Clean),
      pordes4: formatNumber(pipe, descu4Clean),
      mondescue: formatNumber(pipe, mondescueClean),
      observ: data.glosa || data.observ || data.comentario || null,
      glossext: data.glossext || data.observacion_ext || '',
      etiqueta: data.etiqueta || data.label || '',
      disabledEtiqueta: data.disabledEtiqueta || false,
      descodadd01: data.descalidad || data.desadd01 || data.descodadd01 || '',
      descodadd02: data.descolor || data.desadd02 || data.descodadd02 || '',
      lote: data.lote || data.numlote || '',
      ancho: data.ancho || data.width || 0,
      fvenci: data.fvenci || data.fechaVencimiento || null,
      modpre: data.modpre || data.modeloPrecio || '',
      acabado: data.acabado || data.finish || '',
      nrocarrete: data.nrocarrete || data.numeroCarrete || '',
      motor: data.motor || data.engine || '',
      chasis: data.chasis || data.frame || '',
      tipafec: data.tipafec || data.tipoAfectacion || '',
      dtipafec: data.dtipafec || data.descTipoAfectacion || '',
      tara: data.tara || data.tare || '',
      combina: data.combina || data.combination || '',
      empalme: data.empalme || data.splice || '',
      proart: data.proart || data.proArt || '',
      consto: data.consto || data.concepto || '',
      largo: formatNumber(pipe, largoClean),
      piezas: formatNumber(pipe, piezaClean),
      pieza: formatNumber(pipe, piezaClean),
      total: totalClean,
      tipcam: formatNumber(pipe, tipcamClean, '1.3-3'),
      costo: formatNumber(pipe, costoClean),
      glosa: data.glosa || data.comentario || '',
      disabledcantid: validaConsto,
      disabledlargo: !validaConsto,
      disabledpiezas: !validaConsto,
      disabledpieza: !validaConsto,
      disabledchasis: true,
      disablednrocarrete: true,
      disabledacabado: true,
      disabledmotor: true,
      ...(validaArray(clases) && { clases: clases })
    }
    return newInsert
  })
}

export function procesarImportacionMasiva(
  registros: any[],
  pipe: DecimalPipe,
  cantiFormat: string,
  precioFormat: string,
  clases?: ClaseDetalle[]
): DetalleDocumentosCab[] {
  const itemsImportados = generarItemsDetalleMasivo(registros, pipe, cantiFormat, precioFormat, 0, clases)
  return itemsImportados
}
export function generarItemDetalleOfInputEtiqueta(
  row: any,
  pipe: DecimalPipe,
  cantiFormat: string,
  precioFormat: string
): DetalleDocumentosCab {

  const precioClean = cleanNumber(row.precio?.precio ?? 0)
  const cantidadClean = 1

  const descu1Clean = cleanNumber(row.precio?.desc01 ?? 0)
  const descu2Clean = cleanNumber(row.precio?.desc02 ?? 0)
  const descu3Clean = cleanNumber(row.precio?.desc03 ?? 0)
  const descu4Clean = cleanNumber(row.precio?.desc04 ?? 0)
  const mondescueClean = cleanNumber(0)
  const mondescueitemClean = cleanNumber(0)

  const totalClean = row.total
    ? cleanNumber(row.total)
    : calcularTotal(
      precioClean,
      cantidadClean,
      descu1Clean,
      descu2Clean,
      descu3Clean,
      descu4Clean
    )

  const validaConsto = constosEspeciales.includes(row.consto)
  const newInsert: DetalleDocumentosCab = {
    positi: row.positi,
    tipinv: row.tipinv,
    codart: row.codart,
    desart: row.descri,
    codalm: row.codalm,
    stock: row.stock,
    undmed: row.coduni,
    codund: row.coduni,
    cantid: formatNumber(pipe, cantidadClean, cantiFormat),
    preuni: formatNumber(pipe, precioClean, precioFormat),
    pordes1: formatNumber(pipe, descu1Clean),
    pordes2: formatNumber(pipe, descu2Clean),
    pordes3: formatNumber(pipe, descu3Clean),
    pordes4: formatNumber(pipe, descu4Clean),
    mondescue: formatNumber(pipe, mondescueClean),
    mondescueitem: formatNumber(pipe, mondescueitemClean),
    observ: '',
    glossext: '',
    etiqueta: row.etiqueta,
    disabledEtiqueta: row.disabledEtiqueta,
    codadd01: '',
    codadd02: '',
    descodadd01: '',
    descodadd02: '',
    lote: '',
    fvenci: row.fvenci,
    acabado: row.acabado,
    nrocarrete: row.nrocarrete,
    motor: row.motor,
    chasis: row.chasis,
    tipafec: '',
    dtipafec: '',
    tara: '',
    consto: row.consto,
    largo: formatNumber(pipe, 1),
    piezas: formatNumber(pipe, 1),
    pieza: formatNumber(pipe, 1),
    total: totalClean,
    disabledcantid: validaConsto,
    disabledlargo: !validaConsto,
    disabledpiezas: !validaConsto,
    disabledpieza: !validaConsto
  }
  return newInsert
}