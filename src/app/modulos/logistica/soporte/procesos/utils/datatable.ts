import { TableData } from "ng-components-tsi";

export const datatableAjustaCostoKardex: TableData[] = [
    { caption: 'Codigo.', fieldname: 'CODART' },
    { caption: 'Artículo', fieldname: 'ARTICULO' },
    { caption: 'Cantidad', fieldname: 'CANTIDAD' },
    { caption: 'Costo soles', fieldname: 'COSTO_SOLES', tipo: 'decimal' },
    { caption: 'Costo dólares', fieldname: 'COSTO_DOLARES', tipo: 'decimal' },
    { caption: 'Observación', fieldname: 'OBSERVACION' }
]