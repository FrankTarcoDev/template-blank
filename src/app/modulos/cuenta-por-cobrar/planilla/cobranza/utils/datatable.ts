import { TableData } from "ng-components-tsi";

export const datatablePlanillaCobranza: TableData[] = [
    { caption: 'Planilla', fieldname: 'planilla' },
    { caption: 'Fecha de emisión', fieldname: 'femisi', tipo:'fecha', swmobile:true },
    { caption: 'Situación', fieldname: 'situac', tipo:'cell-render', swmobile:true },
    { caption: 'Concepto', fieldname: 'concep', swmobile:true },
    { caption: 'Moneda', fieldname: 'tipmon', swmobile:true },
    { caption: 'Banco', fieldname: 'desban', swmobile:true },   
]
export const datatableDetallePlanillaCobranza: TableData[] = [
    { caption: 'Cuenta', fieldname: 'cuenta' },
    { caption: 'DH', fieldname: 'dh' },
    { caption: 'Cliente', fieldname: 'codpro' },
    { caption: 'Descripción', fieldname: 'razon' },
    { caption: 'Operación', fieldname: 'tdocum' },
    { caption: 'Tip. Doc', fieldname: 'tipdoc' },
    { caption: 'Num. Doc', fieldname: 'numdoc' },
    { caption: 'Referencia', fieldname: 'refere' },
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'F. Vencimiento', fieldname: 'fvenci', tipo: 'fecha' },
    { caption: 'Tipo moneda', fieldname: 'moneda' },
    { caption: 'Importe contable', fieldname: 'importe' },
    { caption: 'Importe soles', fieldname: 'impor01' },
    { caption: 'Importe dólares', fieldname: 'impor02' }
]
