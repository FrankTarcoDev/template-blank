import { TableData } from "ng-components-tsi";

export const datatableCheques:TableData[] = [
    { caption: 'C. Banco', fieldname: 'codban'},
    { caption: 'Descripción de banco', fieldname: 'desban'},
    { caption: 'Serie', fieldname: 'serie' },
    { caption: 'Descripción', fieldname: 'desche'}
]

export const datatableDetalleCheque: TableData[] = [
    { caption: 'Serie', fieldname: 'serie', swmobile:true },
    { caption: 'Cheque', fieldname: 'correl', swmobile:true },
    { caption: 'Descripción', fieldname: 'desche', swmobile:true },
]

export const datatableDetalleChequeMantenimiento: TableData[] = [
    { caption: 'Correlativo', fieldname: 'correl', swmobile:true },
    { caption: 'Situación', fieldname: 'situac', tipo:'cell-render', swmobile:true },
    { caption: 'Libro', fieldname: 'libro', swmobile:true },
    { caption: 'Periodo', fieldname: 'periodo', swmobile:true },
    { caption: 'Mes', fieldname: 'mes', swmobile:true },
    { caption: 'Asiento', fieldname: 'asiento', swmobile:true }
]