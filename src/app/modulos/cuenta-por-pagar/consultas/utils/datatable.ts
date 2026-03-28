import { TableData } from "ng-components-tsi";

export const datatableProveedorDetalleCxp: TableData[] = [
    { caption: '#Interno', fieldname: 'comprobante' },
    { caption: 'Tipdoc', fieldname: 'abrevi', swmobile:true },
    { caption: 'Comprobante', fieldname: 'docume' },
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha', swmobile:true },
    { caption: 'F. Vencimiento', fieldname: 'fvenci', tipo: 'fecha', swmobile:true },
    { caption: 'F. Cancelación', fieldname: 'fcance', tipo: 'fecha' },
    { caption: 'Mora', fieldname: 'mora' },
    { caption: 'Moneda', fieldname: 'tipmon', swmobile:true },
    { caption: 'Importe original', fieldname: 'tdocumento', tipo:'decimal', swmobile:true },
    { caption: 'Debe', fieldname: 'debe', tipo:'decimal' },
    { caption: 'Haber', fieldname: 'haber', tipo:'decimal' },
    { caption: 'Saldo', fieldname: 'saldo', tipo:'decimal', swmobile:true },
    { caption: 'Planilla', fieldname: 'planilla' , swmobile:true},
    { caption: 'Descripción', fieldname: 'descri' },
    { caption: 'Planilla-Letra(s)', fieldname: 'planletra' },
    { caption: 'Banco', fieldname: 'desban' },
    { caption: '#Banco', fieldname: 'numbco' },
    { caption: 'Operación', fieldname: 'operac' },
    { caption: 'Tcambio', fieldname: 'tipcam', tipo:'decimal', decimales:3 },
    { caption: 'Referencia', fieldname: 'refere01' },
    { caption: 'Referencia 2', fieldname: 'refere02' },
    { caption: 'Operación', fieldname: 'desoperac' }
    
]