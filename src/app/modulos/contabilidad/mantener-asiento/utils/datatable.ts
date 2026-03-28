import { TableData } from "ng-components-tsi";

export const datatableMantenerAsiento: TableData[] = [
    { caption: 'Periodo', fieldname: 'periodo', swmobile: true },
    { caption: 'Mes', fieldname: 'mes', swmobile: true },
    { caption: 'Libro', fieldname: 'libro', swmobile: true },
    { caption: 'Asiento', fieldname: 'asiento', swmobile: true },
    { caption: 'Fecha', fieldname: 'fecha', tipo: 'fecha', swmobile: true },
    { caption: 'Situación', fieldname: 'situac', tipo: 'cell-render', swmobile: true },
    { caption: 'Concepto', fieldname: 'concep' },
    { caption: 'Moneda', fieldname: 'moneda', swmobile: true }

]

export const datatableDetalleMantenerAsiento: TableData[] = [
    { caption: 'Item', fieldname: 'item' },
    { caption: 'Cuenta', fieldname: 'cuenta' },
    { caption: 'Concepto', fieldname: 'concep' },
    { caption: 'T.Operación', fieldname: 'topera' },
    { caption: 'Fecha', fieldname: 'fecha', tipo: 'fecha' },
    { caption: 'DH', fieldname: 'dh' },
    { caption: 'Debe M.N.', fieldname: 'debe01', tipo: 'cell-render' },
    { caption: 'Haber M.N.', fieldname: 'haber01', tipo: 'cell-render' },
    { caption: 'Debe M.E.', fieldname: 'debe02', tipo: 'cell-render' },
    { caption: 'Haber M.E.', fieldname: 'haber02', tipo: 'cell-render' },
    { caption: 'Moneda', fieldname: 'moneda' },
    { caption: 'Importe', fieldname: 'importe', tipo: 'decimal' },
    { caption: 'Tipo Cambio', fieldname: 'tcambio', tipo: 'decimal', decimales: 3 },
    { caption: 'Importe01', fieldname: 'impor01', tipo: 'decimal' },
    { caption: 'Importe02', fieldname: 'impor02', tipo: 'decimal' },
    { caption: 'C.Costo', fieldname: 'ccosto' },
    { caption: 'Proyecto', fieldname: 'proyec' },
    { caption: 'Subcentro. Costo', fieldname: 'subcco' },
    { caption: 'Razon social', fieldname: 'razon' }
];

export const datatableDetalleMantenerAsientoRC: TableData[] = [
    ...datatableMantenerAsiento, ...[
        { caption: 'Cod. Cliente', fieldname: 'codclir' },
        { caption: 'Cod. Sede', fieldname: 'codenv' }
    ]

];