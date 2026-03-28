import { TableData } from "ng-components-tsi";

export const datatableCxP: any[] = [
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
  { caption: 'Referencia 1', fieldname: 'refere01', tipo: 'input', visible: true },
  { caption: 'Referencia 2', fieldname: 'refere02', tipo: 'input', visible: true },
  { caption: 'F.Emisión', fieldname: 'doc_femisi', tipo: 'fecha', visible: true },
  { caption: 'F.Vencimiento', fieldname: 'doc_fvenci', tipo: 'fecha', visible: true },
  { caption: 'T. Operación', fieldname: 'tope', visible: true },
  { caption: 'Nro. Operación', fieldname: 'numbco', visible: true },
  { caption: 'Tipo', fieldname: 'tipo', visible: true },
  { caption: 'Docu', fieldname: 'docu', visible: true }
]

export const datatableLetra: TableData[] = [
  { caption: 'item', fieldname: 'item', visible: true },
  { caption: 'Cuenta', fieldname: 'cuenta', visible: true },
  { caption: 'DH', fieldname: 'dh', visible: true },
  { caption: 'Proveedor', fieldname: 'codcli', visible: true },
  { caption: 'Razón Social', fieldname: 'doc_razonc', visible: true },
  { caption: 'Referencia 1', fieldname: 'refere', visible: true },
  { caption: 'Referencia 2', fieldname: 'refere02', visible: true },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha', visible: true },
  { caption: 'F.Vencimiento', fieldname: 'fvenci', tipo: 'fecha', visible: true },
  { caption: 'Tipo moneda', fieldname: 'tipmon', visible: true },
  { caption: 'Importe', fieldname: 'importe', tipo: 'decimal', visible: true },
  { caption: 'Importe soles', fieldname: 'impor01', tipo: 'decimal', visible: true },
  { caption: 'Importe dólares', fieldname: 'impor02', tipo: 'decimal', visible: true },
  { caption: 'Tipo', fieldname: 'tipo', visible: true },
  { caption: 'Docu', fieldname: 'docu', visible: true }
]

export const datatableCobranza: TableData[] = [
  { caption: 'Cuenta', fieldname: 'cuenta', visible: true },
  { caption: 'DH', fieldname: 'dh', visible: true },
  { caption: 'Proveedor', fieldname: 'codcli', visible: true },
  { caption: 'Referencia', fieldname: 'refere', visible: true },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha', visible: true },
  { caption: 'F.Vencimiento', fieldname: 'fvenci', tipo: 'fecha', visible: true },
  { caption: 'Tipo moneda', fieldname: 'tipmon', visible: true },
  { caption: 'Importe', fieldname: 'importe', tipo: 'decimal', visible: true },
  { caption: 'Importe soles', fieldname: 'impor01', tipo: 'decimal', visible: true },
  { caption: 'Importe dólares', fieldname: 'impor02', tipo: 'decimal', visible: true }
]

export const datatableNotas: TableData[] = [
  { caption: 'Cuenta', fieldname: 'cuenta', visible: true },
  { caption: 'DH', fieldname: 'dh', visible: true },
  { caption: 'Proveedor', fieldname: 'codcli', visible: true },
  { caption: 'Razón Social', fieldname: 'doc_razonc', visible: true },
  { caption: 'Referencia 1', fieldname: 'refere', visible: true },
  { caption: 'Referencia 2', fieldname: 'refere02', visible: true },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha', visible: true },
  { caption: 'F.Vencimiento ', fieldname: 'fvenci', tipo: 'fecha', visible: true },
  { caption: 'Tipo moneda', fieldname: 'tipmon', visible: true },
  { caption: 'Importe', fieldname: 'importe', tipo: 'decimal', visible: true },
  { caption: 'Importe soles', fieldname: 'impor01', tipo: 'decimal', visible: true },
  { caption: 'Importe dólares', fieldname: 'impor02', tipo: 'decimal', visible: true },
  { caption: 'Tipo', fieldname: 'tipo', visible: true },
  { caption: 'Docu', fieldname: 'docu', visible: true }
]

export const tabDataTable = {
  'cxp': { title: 'Cuentas por Pagar', active: 1 },
  'letra': { title: 'Generación de Letra', active: 2 },
  'cobranza': { title: 'Cheque cobranza futura', active: 3 },
  'notas': { title: 'Notas contables', active: 4 }
}
