import { PlanillaBancoTipo } from "@cuentas-cobrar/planilla-bancos/utils/constantes";

export enum keyCxc {
  COBRANZA = 'cobranza',
  DOCUMENTOS_VARIOS = 'documentos-varios',
  CANJES_REFINANCIACIONES = 'canjes-refinanciaciones',
  EXTORNO_COBRANZA = 'extorno-cobranza',
}
export enum keyDetalle {
  CXC = 'cxc',
  CXP = 'cxp',
  DOC_BANCO = 'doc-banco',
  DOC_BANCO_VARIOS = 'doc-banco-varios',
  DOC_RENOVACION = 'doc-renovacion'

}

export const mapTitleCuentasPorCobrar = {
  [keyCxc.COBRANZA]: 'Planilla de cobranza de documentos',
  [keyCxc.DOCUMENTOS_VARIOS]: 'Planilla de documentos varios',
  [keyCxc.CANJES_REFINANCIACIONES]: 'Planilla de canjes y refinanciaciones',
  [keyCxc.EXTORNO_COBRANZA]: 'Planilla de extorno cobranza',
};
export const mapSituacion = {
  A: 'Emitido',
  B: 'Contabilizado',
  C: 'Anulado',
};
export const titleMap = {
  [keyCxc.EXTORNO_COBRANZA]: 'Documentos extorno',
  [PlanillaBancoTipo.ENVIO_DOCUMENTOS]: 'Envio de documentos',
  [PlanillaBancoTipo.INGRESO_DOCUMENTOS]: 'Ingreso',
  [PlanillaBancoTipo.RETIRO_DOCUMENTOS]: 'Retiro',
  [PlanillaBancoTipo.PROTESTO]: 'Protestos',
  [PlanillaBancoTipo.CANCELACION_DESCUENTO]: 'Cancelación',
  [PlanillaBancoTipo.CARGO_DOCUMENTO]: 'Documentos cargo',
  [PlanillaBancoTipo.RENOVACION_DESCUENTO]: 'Renovación de descuento',
  [PlanillaBancoTipo.RENOVACION_COBRANZA]: 'Renovación de cobranza'
}
export const mapTitleCargaRapida = {
  [keyDetalle.CXC]: ' carga rápida',
  [keyDetalle.CXP]: ' carga rápida cxp',
  [keyDetalle.DOC_BANCO]: ' - carga rápida',
  [keyDetalle.DOC_BANCO_VARIOS]: ' - carga por interlocutor comercial',
  [keyDetalle.DOC_RENOVACION] : ' - carga por interlocutor comercial'
  
};

export const CONFIG_CABECERA_PLANILLA_DEFAULT = {
  firstColumn: [
    { key: 'libro' },
    { key: 'periodo' },
    { key: 'mes' },
    { key: 'dia' },
    { key: 'moneda' },
    { key: 'concepto' },
  ],
  lastColumn: [
    { key: 'asiento' },
    { key: 'situac' },
    { key: 'tipcam' },
    { key: 'unidad_negocio' },
    { key: 'flujo_caja' },
  ],
};
export const TIPO_ENVIO_LIST = [
  { codigo: 1, descri: 'COBRANZA' },
  { codigo: 2, descri: 'DESCUENTO' },
  { codigo: 3, descri: 'GARANTÍA' }
]