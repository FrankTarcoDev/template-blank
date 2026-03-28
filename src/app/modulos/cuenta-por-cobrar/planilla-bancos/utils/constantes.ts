import { TOTALS_PLANILLA_STRUCTURE } from "@cuentas-cobrar/planilla/canjes-refinanciaciones/utils/constantes";

export enum PlanillaBancoTipo {
    ENVIO_DOCUMENTOS = 'envio',
    INGRESO_DOCUMENTOS = 'ingreso',
    RETIRO_DOCUMENTOS = 'retiro',
    PROTESTO = 'protesto',
    CANCELACION_DESCUENTO = 'cancelacion',
    CARGO_DOCUMENTO = 'cargo',
    RENOVACION = 'renovacion',
    RENOVACION_DESCUENTO = 'renovacion-descuento',
    RENOVACION_COBRANZA = 'renovacion-cobranza'
}

export const titleMap = {
    [PlanillaBancoTipo.ENVIO_DOCUMENTOS]: 'Envio de documentos al banco',
    [PlanillaBancoTipo.INGRESO_DOCUMENTOS]: 'Ingreso a banco',
    [PlanillaBancoTipo.RETIRO_DOCUMENTOS]: 'Retiro a banco',
    [PlanillaBancoTipo.PROTESTO]: 'Protesto',
    [PlanillaBancoTipo.CANCELACION_DESCUENTO]: 'Cancelacion de descuentos',
    [PlanillaBancoTipo.CARGO_DOCUMENTO]: 'Cargo por documento',
    [PlanillaBancoTipo.RENOVACION]: 'Renovación'
}

const apiMap = {
    [PlanillaBancoTipo.ENVIO_DOCUMENTOS]: 'planilla-envio-banco',
    [PlanillaBancoTipo.INGRESO_DOCUMENTOS]: 'planilla-ingreso-banco',
    [PlanillaBancoTipo.RETIRO_DOCUMENTOS]: 'planilla-retiro-banco',
    [PlanillaBancoTipo.PROTESTO]: 'planilla-protestos',
    [PlanillaBancoTipo.CANCELACION_DESCUENTO]: 'planilla-cancelacion-en-descuento',
    [PlanillaBancoTipo.CARGO_DOCUMENTO]: 'planilla-cargo-por-documentos',
    [PlanillaBancoTipo.RENOVACION]: 'planilla-renovaciones'
}

const libMap = {
    [PlanillaBancoTipo.ENVIO_DOCUMENTOS]: ['64', '98'],
    [PlanillaBancoTipo.INGRESO_DOCUMENTOS]: ['37', '98'],
    [PlanillaBancoTipo.RETIRO_DOCUMENTOS]: ['65', '98'],
    [PlanillaBancoTipo.PROTESTO]: ['66','98'],
    [PlanillaBancoTipo.CANCELACION_DESCUENTO]: ['67', '98'],
    [PlanillaBancoTipo.CARGO_DOCUMENTO]: ['38', '98'],
    [PlanillaBancoTipo.RENOVACION]: ['12','31']
}

export function titlePlanillaBancos(usecase:PlanillaBancoTipo): string {
    return `Consulta de ${titleMap[usecase]}`;
}

export function apiEndpointPlanillaBancos(usecase:PlanillaBancoTipo): string {
    return apiMap[usecase];
}

export function librosContablesPlanillaBancos(usecase:PlanillaBancoTipo): string[] {
    return libMap[usecase];
}
export const TOTALS_PLANILLA_ENVIO_BANCOS_STRUCTURE = [
  ['Total debe MN:', 'totdebe01', 'Total depósito ME:', 'totdeposito_me'],
  ['Total haber MN:', 'tothaber01', 'Total depósito MN:', 'totdeposito_mn'],
  ['Diferencia MN:', 'totdiferencia01', 'Total por cobrar ME:', 'totdoc_clie_me'],
  ['Total debe ME:', 'totdebe02', 'Total por cobrar MN:', 'totdoc_clie_mn'],
  ['Total haber ME:', 'tothaber02', '', ''],
  ['Diferencia ME:', 'totdiferencia02', '', '']
] as const;

export const mapDataCalculo = {
    [PlanillaBancoTipo.INGRESO_DOCUMENTOS]: TOTALS_PLANILLA_ENVIO_BANCOS_STRUCTURE,
    [PlanillaBancoTipo.CARGO_DOCUMENTO]: TOTALS_PLANILLA_STRUCTURE,
    [PlanillaBancoTipo.RENOVACION]: TOTALS_PLANILLA_STRUCTURE
}
export const mapRutas = {
    [PlanillaBancoTipo.ENVIO_DOCUMENTOS]: 'documentos-bancos',
    [PlanillaBancoTipo.INGRESO_DOCUMENTOS]: 'planilla-ingreso-banco',
    [PlanillaBancoTipo.RETIRO_DOCUMENTOS]: 'planilla-retiro-banco',
    [PlanillaBancoTipo.PROTESTO]: 'planilla-protesto',
    [PlanillaBancoTipo.CANCELACION_DESCUENTO]: 'planilla-cancelacion-descuento',
    [PlanillaBancoTipo.CARGO_DOCUMENTO]: 'planilla-cargo-documento',
    [PlanillaBancoTipo.RENOVACION]: 'planilla-renovacion'
}