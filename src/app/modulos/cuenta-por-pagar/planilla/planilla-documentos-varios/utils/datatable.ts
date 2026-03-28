import { TableData } from "ng-components-tsi";

export const datatable: TableData[] = [
  { caption: 'NumInt', fieldname: 'tipodocu', visible: true },
  { caption: 'Cuenta', fieldname: 'cuenta', visible: true },
  { caption: 'DH', fieldname: 'dh', visible: true },
  { caption: 'Cliente', fieldname: 'codcli', visible: true },
  { caption: 'Descripción', fieldname: 'doc_razonc', visible: true },
  { caption: 'Operación', fieldname: 'codban', visible: true },
  { caption: 'Tip. Doc', fieldname: 'tipdoc', visible: true },
  { caption: 'Num. Doc', fieldname: 'numdoc', visible: true },
  { caption: 'O.P', fieldname: 'refere', visible: true },
  { caption: 'Referencia', fieldname: 'refere02', visible: true },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha', visible: true },
  { caption: 'F.Vencimiento', fieldname: 'fvenci', tipo: 'fecha', visible: true },
  { caption: 'Tipo moneda', fieldname: 'tipmon', visible: true },
  { caption: 'Importe contable', fieldname: 'importe', tipo: 'decimal', visible: true },
  { caption: 'Importe soles', fieldname: 'impor01', tipo: 'decimal', visible: true },
  { caption: 'Importe dólares', fieldname: 'impor02', tipo: 'decimal', visible: true }
]

export const datatableDocumentos: TableData[] = [
  { caption: 'Cuenta', fieldname: 'cuenta', visible: true },
  { caption: 'DH', fieldname: 'dh', visible: true },
  { caption: 'Proveedor', fieldname: 'codcli', visible: true },
  { caption: 'Descripción', fieldname: 'doc_razonc', visible: true },
  { caption: 'Operación', fieldname: 'codban', visible: true },
  { caption: 'Tip. Doc', fieldname: 'tipdoc', visible: true },
  { caption: 'Num. Doc', fieldname: 'numdoc', visible: true },
  { caption: 'Referencia', fieldname: 'refere', visible: true },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha', visible: true },
  { caption: 'F.Vencimiento', fieldname: 'fvenci', tipo: 'fecha', visible: true },
  { caption: 'Tipo moneda', fieldname: 'tipmon', visible: true },
  { caption: 'Importe contable', fieldname: 'importe', tipo: 'decimal', visible: true },
  { caption: 'Importe soles', fieldname: 'impor01', tipo: 'decimal', visible: true },
  { caption: 'Importe dólares', fieldname: 'impor02', tipo: 'decimal', visible: true }
]

export const datatableCargosAbonos: TableData[] = [
  { caption: 'Cuenta', fieldname: 'cuenta', visible: true },
  { caption: 'D/H', fieldname: 'dh', visible: true },
  { caption: 'N° Operación ', fieldname: 'codban', visible: true },
  { caption: 'Desc. Operación ', fieldname: 'desOperacion', visible: true },
  { caption: 'T. cancelación.', fieldname: 'tipdep', visible: true },
  { caption: 'Depósito contable', fieldname: 'deposito', visible: true },
  { caption: 'Depósito S/.', fieldname: 'impor01', tipo: 'decimal', visible: true },
  { caption: 'Depósito $', fieldname: 'impor02', tipo: 'decimal', visible: true },
  { caption: 'T. cambio ', fieldname: 'tipcam', tipo: 'decimal', visible: true },
  { caption: 'Situación', fieldname: 'situac', visible: true }
]

export const tabDataTable = {
  'documento': { title: 'Documento', active: 1 },
  'cargos': { title: 'Cargos o abonos', active: 2 }
}