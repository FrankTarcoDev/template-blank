import { TableData } from "ng-components-tsi";

export const datatableCentroCosto:TableData[] = [
    { caption: 'Código', fieldname: 'codigo'},
    { caption: 'Descripción', fieldname: 'descri' },
    { caption: 'Subcentro de costo', fieldname: 'succcosto', tipo:'cell-render' },
    { caption: 'Destino', fieldname: 'destino', tipo: 'cell-render' },
    { caption: 'Activo', fieldname: 'swacti', tipo: 'cell-render' }
]