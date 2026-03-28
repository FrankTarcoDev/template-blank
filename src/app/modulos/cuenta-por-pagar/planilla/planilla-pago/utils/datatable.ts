import { TableData } from "ng-components-tsi";

export const datatableCxP: any[] = [
  { caption: 'Item', fieldname: 'item', visible: true },
  { caption: 'Retiene', fieldname: 'swchkretiene', visible: true },
  { caption: 'Descuenta Ret.', fieldname: 'swchksepaga', visible: true },
  { caption: 'Cuenta', fieldname: 'cuenta', visible: true },
  { caption: 'DH', fieldname: 'dh', visible: true },
  { caption: 'Razon Social', fieldname: 'doc_razonc', visible: true },
  { caption: 'CP', fieldname: 'abrevi', visible: true },
  { caption: '#Documento', fieldname: 'docume', visible: true },
  { caption: 'Moneda', fieldname: 'doc_moneda', visible: true },
  { caption: 'Importe Original', fieldname: 'doc_importe', tipo: 'decimal', visible: true },
  { caption: 'Saldo', fieldname: 'doc_saldo', tipo: 'decimal', visible: true },
  { caption: 'Moneda', fieldname: 'tipmon', width: 120, tipo: 'input-select', visible: true },
  { caption: 'Amortización', fieldname: 'amorti', width: 120, tipo: 'input-decimal', pipe: '1.2-2', visible: true },
  { caption: 'Amortización MN', fieldname: 'impor01', tipo: 'input-decimal', pipe: '1.2-2', visible: true },
  { caption: 'Amortización ME', fieldname: 'impor02', tipo: 'input-decimal', pipe: '1.2-2', visible: true },
  { caption: 'T. Cambio', fieldname: 'tipcam', tipo: 'decimal', visible: true },
  { caption: 'Referencia MN', fieldname: 'refere01', tipo: 'input', visible: true },
  { caption: 'Referencia ME', fieldname: 'refere02', tipo: 'input', visible: true },
  { caption: 'F.Emisión', fieldname: 'doc_femisi', tipo: 'fecha', visible: true },
  { caption: 'F.Vencimiento', fieldname: 'doc_fvenci', tipo: 'fecha', visible: true },
  { caption: 'T. Operación', fieldname: 'tope', visible: true },
  { caption: 'Nro. Operación', fieldname: 'numbco', visible: true },
  { caption: 'Tipo', fieldname: 'tipo', visible: true },
  { caption: 'Docu', fieldname: 'docu', visible: true }
]

export const datatableCxC: any[] = [
  { caption: 'Cuenta', fieldname: 'cuenta', visible: true },
  { caption: 'DH', fieldname: 'dh', visible: true },
  { caption: 'Razon Social', fieldname: 'doc_razonc', visible: true },
  { caption: 'CP', fieldname: 'abrevi', visible: true },
  { caption: 'Num. Int', fieldname: 'numint', visible: true },
  { caption: 'Serie', fieldname: 'doc_serie', visible: true },
  { caption: 'Número', fieldname: 'doc_numero', visible: true },
  { caption: 'Moneda', fieldname: 'doc_moneda', visible: true },
  { caption: 'Importe Original', fieldname: 'doc_importe', tipo: 'decimal', visible: true },
  { caption: 'Saldo', fieldname: 'doc_saldo', tipo: 'decimal', visible: true },
  { caption: 'Moneda', fieldname: 'tipmon', width: 120, tipo: 'input-select', visible: true },
  { caption: 'Amortización', fieldname: 'amorti', width: 120, tipo: 'input-decimal', pipe: '1.2-2', visible: true },
  { caption: 'Amortización MN', fieldname: 'impor01', tipo: 'input-decimal', pipe: '1.2-2', visible: true },
  { caption: 'Amortización ME', fieldname: 'impor02', tipo: 'input-decimal', pipe: '1.2-2', visible: true },
  { caption: 'T. Cambio', fieldname: 'tipcam', visible: true },
  { caption: 'Referencia ', fieldname: 'doccan', tipo: 'input', visible: true },
  { caption: 'F.Emisión', fieldname: 'doc_femisi', tipo: 'fecha', visible: true },
  { caption: 'F.Vencimiento', fieldname: 'doc_fvenci', tipo: 'fecha', visible: true },
  { caption: 'T. Operación', fieldname: 'tope', visible: true },
  { caption: 'Nro. Operación', fieldname: 'numbco', visible: true }
]

export const datatableOperaciones: TableData[] = [
  { caption: 'Cuenta', fieldname: 'cuenta', visible: true },
  { caption: 'D/H', fieldname: 'dh', visible: true },
  { caption: 'Operación ', fieldname: 'codban', visible: true },
  { caption: 'Desc. Operación ', fieldname: 'desban', visible: true },
  { caption: 'Medio de pago', fieldname: 'tipdep', visible: true },
  { caption: 'Desc. Medio de pago', fieldname: 'desdep', visible: true },
  { caption: 'O.P', fieldname: 'op', visible: true },
  { caption: 'Depósito S/.', fieldname: 'impor01', visible: true },
  { caption: 'Depósito $', fieldname: 'impor02', visible: true },
  { caption: 'T. cambio ', fieldname: 'tipcam', visible: true },
  { caption: 'Situación', fieldname: 'situac', visible: true }
]

export const datatableAplicaciones: TableData[] = [
{ caption: 'Cuenta', fieldname: 'cuenta', visible: true },
{ caption: 'DH', fieldname: 'dh', visible: true },
{ caption: 'Razon Social', fieldname: 'doc_razonc', visible: true },
{ caption: 'CP', fieldname: 'abrevi', visible: true },
{ caption: '#Documento', fieldname: 'docume', visible: true },
{ caption: 'Moneda', fieldname: 'tipmon', visible: true },
{ caption: 'Importe Original', fieldname: 'doc_importe', visible: true },
{ caption: 'Saldo', fieldname: 'doc_saldo', visible: true },
{ caption: 'Moneda', fieldname: 'tipmon', visible: true },
{ caption: 'Amortización', fieldname: 'amorti', visible: true },
{ caption: 'Amortización MN', fieldname: 'impor01', visible: true },
{ caption: 'Amortización ME', fieldname: 'impor02', visible: true },
{ caption: 'T. Cambio', fieldname: 'tipcam', visible: true },
{ caption: 'Referencia MN', fieldname: 'refere01', visible: true },
{ caption: 'Referencia ME', fieldname: 'refere02', visible: true },
{ caption: 'F.Emisión', fieldname: 'doc_femisi', visible: true },
{ caption: 'F.Vencimiento', fieldname: 'doc_fvenci', visible: true },
{ caption: 'T. Operación', fieldname: 'tope', visible: true },
{ caption: 'Nro. Operación', fieldname: 'numbco', visible: true },
{ caption: 'Tipo', fieldname: 'tipo', visible: true },
{ caption: 'Docu', fieldname: 'docu', visible: true }
]

export const tabDataTablePlanillaPagos = {
  'cxp': { title: 'Cuentas por Pagar', active: 1 },
  'cxc': { title: 'Cuentas por Cobrar', active: 2 },
  'operaciones': { title: 'Operaciones', active: 3 },
  // 'aplicaciones': { title: 'Aplicaciones', active: 4 }
}