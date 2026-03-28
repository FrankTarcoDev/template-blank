import { TableData } from "ng-components-tsi";

export const datatableMovimientosCB: TableData[] = [
    { caption: 'Fecha', fieldname: 'fecha', tipo:'fecha', swmobile:true },
    { caption: 'Libro', fieldname: 'libro', swmobile:true },
    { caption: 'Asiento', fieldname: 'asiento', swmobile:true },
    { caption: 'Concepto', fieldname: 'concep' ,swmobile:true, width:350 },
    { caption: 'Refere', fieldname: 'referencia', swmobile:true, width:350 },
    { caption: 'Nro Operación', fieldname: 'numeroref', swmobile:true },
    { caption: 'Check', fieldname: 'selected' },
    { caption: 'Debe', fieldname: 'debe',tipo:'decimal', swmobile:true },
    { caption: 'Haber', fieldname: 'haber', tipo:'decimal', swmobile:true },
    { caption: 'Operación', fieldname: 'destopera', swmobile:true },
    { caption: 'Numero', fieldname: 'numero', swmobile:true },
    { caption: 'Razón social', fieldname: 'razon', swmobile:true },
    { caption: '#Item', fieldname: 'item', swmobile:true }
]


export const datatableOperacionesCB: TableData[] = [
    { caption: '#Item', fieldname: 'numite', swmobile:true },
    { caption: 'Fecha', fieldname: 'b_fecha', tipo:'fecha', swmobile:true },
    { caption: 'Concepto', fieldname: 'b_concepto' ,swmobile:true },
    { caption: 'Check', fieldname: 'selected' },
    { caption: 'Debe', fieldname: 'b_debe',tipo:'decimal', swmobile:true },
    { caption: 'Haber', fieldname: 'b_haber', tipo:'decimal', swmobile:true },
    { caption: 'Nro Operación', fieldname: 'b_numero', swmobile:true },
    { caption: 'Libro', fieldname: 'm_libro', swmobile:true },
    { caption: 'Asiento', fieldname: 'm_asiento', swmobile:true }
]

export const datatableOperacionesNoConciliadasCB: TableData[] = [
    { caption: '#Item', fieldname: 'numite', swmobile:true },
    { caption: 'Fecha', fieldname: 'b_fecha', tipo:'fecha', swmobile:true },
    { caption: 'Concepto', fieldname: 'b_concepto' ,swmobile:true },
    { caption: 'Check', fieldname: 'selected_auto' },
    { caption: 'Debe', fieldname: 'b_debe',tipo:'decimal', swmobile:true },
    { caption: 'Haber', fieldname: 'b_haber', tipo:'decimal', swmobile:true },
    { caption: 'Nro Operación', fieldname: 'b_numero', swmobile:true }
]