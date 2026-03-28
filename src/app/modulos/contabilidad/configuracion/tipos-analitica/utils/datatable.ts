import { TableData } from "ng-components-tsi";

export const datatableTipoAnalitica:TableData[] = [
    { caption: 'ID', fieldname: 'codtana' },
    { caption: 'Descripción', fieldname: 'descri' },
    { caption: 'Moneda', fieldname: 'moneda', tipo: 'text-center' },
    { caption: 'Apertura', fieldname: 'swapertura',  tipo: 'cell-render' },
    { caption: 'Activo', fieldname: 'swacti', tipo: 'cell-render' }
]