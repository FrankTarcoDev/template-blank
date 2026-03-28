import { TableData } from "ng-components-tsi";

export const datatableProvisionObligaciones: TableData[] = [
    { caption: 'Periodo', fieldname: 'periodo', swmobile:true },
    { caption: 'Mes', fieldname: 'mes', swmobile:true },
    { caption: 'Libro', fieldname: 'libro', swmobile:true },
    { caption: 'Asiento', fieldname: 'secuencia', swmobile:true },
    { caption: 'Fecha', fieldname: 'femisi', tipo: 'fecha', swmobile:true },
    { caption: 'Código', fieldname: 'codcli', swmobile:true },
    { caption: 'Razón social', fieldname: 'razonc', swmobile:true },
    { caption: 'Situación', fieldname: 'situac', tipo:'cell-render',swmobile:true },
    { caption: 'Estado', fieldname: 'situacda', tipo:'cell-render',swmobile:true },
    { caption: 'Concepto', fieldname: 'concep' },
    { caption: 'Moneda', fieldname: 'tipmon', swmobile:true }
    
]

export const datatableDetalleProvisionObligaciones: TableData[] = [
  { caption: 'Cuenta', fieldname: 'cuenta', visible: true },
  { caption: 'DH', fieldname: 'dh', visible: true },
  { caption: 'Cliente', fieldname: 'codcli', visible: true },
  { caption: 'Descripción', fieldname: 'doc_razonc', visible: true },
  { caption: 'Tip. Doc', fieldname: 'tipdoc', visible: true },
  { caption: 'Num. Doc', fieldname: 'numdoc', visible: true },
  { caption: 'Referencia', fieldname: 'refere02', visible: true },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo:'fecha', visible: true },
  { caption: 'F.Vencimiento', fieldname: 'fvenci', tipo:'fecha', visible: true },
  { caption: 'Tipo moneda', fieldname: 'tipmon', visible: true },
  { caption: 'Importe contable', fieldname: 'importe', tipo:'decimal', visible: true },
  { caption: 'Importe soles', fieldname: 'impor01', tipo:'decimal', visible: true },
  { caption: 'Importe dólares', fieldname: 'impor02', tipo:'decimal', visible: true }
]


export const datatableAprobarProvisionObligaciones: TableData[] = [
  { caption: 'Tip. Doc', fieldname: 'tipdocAbrevi', visible: true },
  { caption: 'Cliente', fieldname: 'codcli', visible: true },
  { caption: 'Razón social', fieldname: 'doc_razonc', visible: true },
  { caption: 'Referencia', fieldname: 'refere', visible: true },
  { caption: 'Moneda', fieldname: 'tipmon', visible: true },
  { caption: 'Importe', fieldname: 'importe', tipo:'decimal', visible: true }
]
