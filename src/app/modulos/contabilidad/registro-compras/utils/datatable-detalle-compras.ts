import { TableData } from "ng-components-tsi";

export const datatableDetalleCompras: TableData[] = [
    { caption: 'Tipinv', fieldname: 'tipinv' },
    { caption: 'Cod. Articulo', fieldname: 'codart' },
    { caption: 'Descripción', fieldname: 'desart' },
    { caption: 'Und', fieldname: 'codund'},
    { caption: 'Cantidad', fieldname: 'cantid', tipo:'decimal' },
    { caption: 'Precio.', fieldname: 'preuni', tipo:'decimal' },
    { caption: 'Importe', fieldname: 'importe', tipo:'decimal' },
    { caption: 'Factor', fieldname: 'factor', position:'end' },
    { caption: 'Cta. Gasto', fieldname: 'ctagasto' },
    { caption: 'C. Costo', fieldname: 'ccosto' },
    { caption: 'Sub. C.Costo', fieldname: 'subccosto'},
    { caption: 'Proyecto', fieldname: 'proyecto' }
];
