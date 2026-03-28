import { TableData } from "ng-components-tsi";

export const datatableOperaciones:TableData[] = [
    { caption: 'Código', fieldname: 'codban' },
    { caption: 'Descripción', fieldname: 'descri' },
    { caption: 'Moneda', fieldname: 'moneda' },
    { caption: 'Nro. de Cuenta', fieldname: 'cuenta' },
    { caption: 'Activo', fieldname: 'swacti', tipo: 'cell-render' }
]

export const datatableOperacionesClases: TableData[] = [
    { caption: 'Clase', fieldname: 'clase' },
    { caption: 'Descripción', fieldname: 'claseDesc' },
    { caption: 'Código', fieldname: 'codigo' },
    { caption: 'Descripción', fieldname: 'codigoDesc' },
    { caption: 'Decimal', fieldname: 'vreal', tipo:'decimal' },
    { caption: 'Cadena', fieldname: 'vstrg' },
    { caption: 'Caracter', fieldname: 'vchar' },
    { caption: 'Fecha', fieldname: 'vdate', tipo:'date' },
    { caption: 'Hora', fieldname: 'vtime' },
    { caption: 'Entero', fieldname: 'ventero' }
  ]