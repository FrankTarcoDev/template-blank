import { keyLogistica } from "../../../utils/constantes"
import { InputConfigDocumentosCabLogistica } from "./input-config-documentos-cab-logistica"
import { FORMULARIO_REQ_COMPRA } from "modulos/logistica/requerimiento-compra/utils/form-registro"
import { FORMULARIO_ORDEN_COMPRA } from "modulos/logistica/orden-compra/utils/form-registro"
import { FORMULARIO_GUIA_DESPACHO, FORMULARIO_GUIA_DESPACHO_OP, FORMULARIO_GUIA_INTERNA, FORMULARIO_GUIA_INTERNA_INGRESO_CANJE, FORMULARIO_GUIA_INTERNA_OC, FORMULARIO_GUIA_INTERNA_SERVICIOS } from "modulos/logistica/guia-interna-servicios-despacho/utils/form-registro"
import { FORMULARIO_TOMA_INVENTARIO } from "modulos/logistica/toma-inventario/utils/form-registro"
import { TIPO_DOCUMENTO } from "@shared/utils/general/constantes"
import { keyComercial } from "@comercial/shared/utils/constantes"
import { LOAD_DATA_REQ_COMPRA } from "modulos/logistica/requerimiento-compra/utils/load-data-sender"
import { LOAD_DATA_ORDEN_COMPRA } from "modulos/logistica/orden-compra/utils/load-data-sender"
import { LOAD_DATA_GUIA_INTERNA_SERVICIOS_DESPACHO } from "modulos/logistica/guia-interna-servicios-despacho/utils/load-data-sender"
import { HeaderDataSender } from "@shared/modulos/comercial-logistica/models/datasender"
import { DocumentosCab } from "@shared/modulos/comercial-logistica/models/documento-cab.model"
import { LoadDataOptions } from "modulos/logistica/shared/models/load-data.model"
import { LOAD_DATA_TOMA_INVENTARIO } from "modulos/logistica/toma-inventario/utils/load-data-sender"

export interface InputConfigCabLogistica {
  first?: InputConfigDocumentosCabLogistica[],
  last?: InputConfigDocumentosCabLogistica[],
  head?: InputConfigDocumentosCabLogistica[]
}

export const configServices = {
  'clases': new Set([keyLogistica.ORDEN_COMPRA])
}

export const titleDocumento = {
  [keyLogistica.REQ_COMPRA]: 'Requerimiento de compra',
  [keyLogistica.ORDEN_COMPRA]: 'Orden de compra',
  [keyLogistica.GUIA_INTERNA]: 'Guía interna',
  [keyLogistica.GUIA_INTERNA_OC]: 'Guía interna con OC',
  [keyLogistica.GUIA_INTERNA_INGRESO_CANJE]: 'Guía interna con ingreso por canje',
  [keyLogistica.GUIA_INTERNA_DEVOLUCION]: 'Guía interna por devolución',
  [keyLogistica.GUIA_INTERNA_SERVICIOS]: 'Guía interna por servicios',
  [keyLogistica.GUIA_DESPACHO]: 'Guía despacho',
  [keyLogistica.GUIA_DESPACHO_OP]: 'Guía despacho con OP',
  [keyLogistica.INVENTARIO_APERTURA]: 'Toma de inventario apertura',
  [keyLogistica.INVENTARIO_MENSUAL]: 'Toma de inventario mensual'
}

export const configInputs = {
  [keyLogistica.REQ_COMPRA]: FORMULARIO_REQ_COMPRA,
  [keyLogistica.ORDEN_COMPRA]: FORMULARIO_ORDEN_COMPRA,
  [keyLogistica.GUIA_INTERNA]: FORMULARIO_GUIA_INTERNA,
  [keyLogistica.GUIA_INTERNA_OC]: FORMULARIO_GUIA_INTERNA_OC,
  [keyLogistica.GUIA_INTERNA_INGRESO_CANJE]: FORMULARIO_GUIA_INTERNA_INGRESO_CANJE,
  [keyLogistica.GUIA_INTERNA_DEVOLUCION]: FORMULARIO_GUIA_INTERNA,
  [keyLogistica.GUIA_INTERNA_SERVICIOS]: FORMULARIO_GUIA_INTERNA_SERVICIOS,
  [keyLogistica.GUIA_DESPACHO]: FORMULARIO_GUIA_DESPACHO,
  [keyLogistica.GUIA_DESPACHO_OP]: FORMULARIO_GUIA_DESPACHO_OP,
  [keyLogistica.INVENTARIO_APERTURA]: FORMULARIO_TOMA_INVENTARIO,
  [keyLogistica.INVENTARIO_MENSUAL]: FORMULARIO_TOMA_INVENTARIO
}

export const configLoadData: Record<string, (dataSender: HeaderDataSender, doc: DocumentosCab | null, options?: LoadDataOptions) => HeaderDataSender> = {
  [keyLogistica.REQ_COMPRA]: LOAD_DATA_REQ_COMPRA,
  [keyLogistica.ORDEN_COMPRA]: LOAD_DATA_ORDEN_COMPRA,
  [keyLogistica.GUIA_INTERNA]: LOAD_DATA_GUIA_INTERNA_SERVICIOS_DESPACHO,
  [keyLogistica.GUIA_INTERNA_OC]: LOAD_DATA_GUIA_INTERNA_SERVICIOS_DESPACHO,
  [keyLogistica.GUIA_INTERNA_INGRESO_CANJE]: LOAD_DATA_GUIA_INTERNA_SERVICIOS_DESPACHO,
  [keyLogistica.GUIA_INTERNA_DEVOLUCION]: LOAD_DATA_GUIA_INTERNA_SERVICIOS_DESPACHO,
  [keyLogistica.GUIA_DESPACHO]: LOAD_DATA_GUIA_INTERNA_SERVICIOS_DESPACHO,
  [keyLogistica.GUIA_DESPACHO_OP]: LOAD_DATA_GUIA_INTERNA_SERVICIOS_DESPACHO,
  [keyLogistica.INVENTARIO_APERTURA]: LOAD_DATA_TOMA_INVENTARIO,
  [keyLogistica.INVENTARIO_MENSUAL]: LOAD_DATA_TOMA_INVENTARIO
}

const DOCS_AYUDA_REQ_COMPRA: number[] = [TIPO_DOCUMENTO.ORDEN_PEDIDO]
const DOCS_AYUDA_ORDEN_COMPRA: number[] = [TIPO_DOCUMENTO.REQ_COMPRA, TIPO_DOCUMENTO.REQ_COMPRA_IMPORTACION]
const DOCS_AYUDA_GUIA_INTERNA: number[] = [TIPO_DOCUMENTO.FACTURA, TIPO_DOCUMENTO.BOLETA, TIPO_DOCUMENTO.GUIA_REMISION, TIPO_DOCUMENTO.GUIA_INTERNA, TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION, TIPO_DOCUMENTO.PEDIDO_MATERIALES]
const DOCS_AYUDA_GUIA_INTERNA_OC: number[] = [TIPO_DOCUMENTO.ORDEN_COMPRA]
const DOCS_AYUDA_GUIA_INTERNA_INGRESO_CANJE: number[] = [TIPO_DOCUMENTO.GUIA_REMISION]
const DOCS_AYUDA_GUIA_INTERNA_DEVOLUCION: number[] = [TIPO_DOCUMENTO.FACTURA, TIPO_DOCUMENTO.BOLETA, TIPO_DOCUMENTO.NOTA_CREDITO, TIPO_DOCUMENTO.ORDEN_DEVOLUCION, TIPO_DOCUMENTO.PEDIDO_MATERIALES]
const DOCS_AYUDA_GUIA_INTERNA_SERVICIOS: number[] = [TIPO_DOCUMENTO.ORDEN_COMPRA]
const DOCS_AYUDA_GUIA_DESPACHO: number[] = [TIPO_DOCUMENTO.ORDEN_PEDIDO]
const DOCS_AYUDA_GUIA_DESPACHO_OP: number[] = [TIPO_DOCUMENTO.ORDEN_PEDIDO]
const DOCS_AYUDA_GUIA_REMISION_INGRESO: number[] = [TIPO_DOCUMENTO.FACTURA, TIPO_DOCUMENTO.BOLETA, TIPO_DOCUMENTO.COTIZACION, TIPO_DOCUMENTO.ORDEN_PEDIDO, TIPO_DOCUMENTO.GUIA_INTERNA, TIPO_DOCUMENTO.ORDEN_DEVOLUCION]

export const configDocAyuda = {
  [keyLogistica.REQ_COMPRA]: DOCS_AYUDA_REQ_COMPRA,
  [keyLogistica.ORDEN_COMPRA]: DOCS_AYUDA_ORDEN_COMPRA,
  [keyLogistica.GUIA_INTERNA]: DOCS_AYUDA_GUIA_INTERNA,
  [keyLogistica.GUIA_INTERNA_OC]: DOCS_AYUDA_GUIA_INTERNA_OC,
  [keyLogistica.GUIA_INTERNA_INGRESO_CANJE]: DOCS_AYUDA_GUIA_INTERNA_INGRESO_CANJE,
  [keyLogistica.GUIA_INTERNA_DEVOLUCION]: DOCS_AYUDA_GUIA_INTERNA_DEVOLUCION,
  [keyLogistica.GUIA_INTERNA_SERVICIOS]: DOCS_AYUDA_GUIA_INTERNA_SERVICIOS,
  [keyLogistica.GUIA_DESPACHO]: DOCS_AYUDA_GUIA_DESPACHO,
  [keyLogistica.GUIA_DESPACHO_OP]: DOCS_AYUDA_GUIA_DESPACHO_OP,
  [keyComercial.GUIA_REMISION_INGRESO]: DOCS_AYUDA_GUIA_REMISION_INGRESO
}

const DOCS_ORIGEN_REQ_COMPRA = TIPO_DOCUMENTO.PEDIDO_MATERIALES

export const configDocOrigen = {
  [keyLogistica.REQ_COMPRA]: DOCS_ORIGEN_REQ_COMPRA
}

export const docsWithALmacenDestinoDocPadre = [
  keyLogistica.GUIA_INTERNA,
  keyLogistica.GUIA_INTERNA_OC,
  keyLogistica.GUIA_INTERNA_DEVOLUCION,
  keyLogistica.GUIA_INTERNA_SERVICIOS,
  keyLogistica.GUIA_DESPACHO,
  keyLogistica.GUIA_DESPACHO_OP
]

export const docsWithDocOrigen = [
  keyLogistica.REQ_COMPRA
]

export const docsWithOutButtons = [
  keyLogistica.INVENTARIO_APERTURA,
  keyLogistica.INVENTARIO_MENSUAL
]

export const docsWithClases = [
  keyLogistica.ORDEN_COMPRA
]

export const docsWithReferenciaContable = [
  keyLogistica.REQ_COMPRA,
  keyLogistica.ORDEN_COMPRA
]

export const docsWithClaseOP = [
  keyLogistica.GUIA_INTERNA,
  keyLogistica.GUIA_INTERNA_DEVOLUCION
]

export const docsWithAlmacenDestino = [
  keyLogistica.GUIA_INTERNA,
  keyLogistica.GUIA_INTERNA_INGRESO_CANJE,
  keyLogistica.GUIA_DESPACHO
]

export const docsWithAlmacenDefecto = [
  keyLogistica.GUIA_INTERNA,
  keyLogistica.GUIA_INTERNA_OC,
  keyLogistica.GUIA_INTERNA_DEVOLUCION,
  keyLogistica.GUIA_INTERNA_SERVICIOS,
  keyLogistica.GUIA_DESPACHO,
  keyLogistica.GUIA_DESPACHO_OP,
  keyLogistica.INVENTARIO_APERTURA,
  keyLogistica.INVENTARIO_MENSUAL
]

export const docsWithEmitAlmacenDefecto = [
  keyLogistica.GUIA_INTERNA,
  keyLogistica.GUIA_INTERNA_OC,
  keyLogistica.GUIA_INTERNA_DEVOLUCION,
  keyLogistica.GUIA_INTERNA_SERVICIOS,
  keyLogistica.GUIA_DESPACHO,
  keyLogistica.GUIA_DESPACHO_OP
]

export const docsWithOutDisabledMoneda = [
  keyLogistica.REQ_COMPRA,
  keyLogistica.ORDEN_COMPRA
]

export const docsWithOutDisabledIgv = [
  keyLogistica.REQ_COMPRA,
  keyLogistica.ORDEN_COMPRA
]

export const docsWithDisabledId = [
  keyLogistica.GUIA_INTERNA_DEVOLUCION
]

export const docsWithDisabledMotivo = [
  keyLogistica.GUIA_INTERNA_OC,
  keyLogistica.GUIA_INTERNA_INGRESO_CANJE,
  keyLogistica.GUIA_INTERNA_SERVICIOS
]

export const docsWithOutValidationAlmacenDestino = [
  { key: keyLogistica.GUIA_INTERNA_INGRESO_CANJE, validateId: false },
  { key: keyLogistica.GUIA_DESPACHO, validateId: true }
]

export const docsWithFilteredMotivos: Partial<Record<keyLogistica, number[] | { exclude: number[] }>> = {
  [keyLogistica.GUIA_INTERNA]: { exclude: [2, 10, 23, 28] },
  [keyLogistica.GUIA_INTERNA_OC]: [1],
  [keyLogistica.GUIA_INTERNA_INGRESO_CANJE]: [10],
  [keyLogistica.GUIA_INTERNA_DEVOLUCION]: [2, 23],
  [keyLogistica.INVENTARIO_APERTURA]: [5],
  [keyLogistica.INVENTARIO_MENSUAL]: [6]
}