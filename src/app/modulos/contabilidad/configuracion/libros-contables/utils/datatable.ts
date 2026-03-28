import { TableData } from "ng-components-tsi";

export const datatableLibroContable:TableData[] = [
    { caption: 'Código', fieldname: 'codlib'},
    { caption: 'Descripción', fieldname: 'descri'},
    { caption: 'Motivo', fieldname: 'desmot' },
    { caption: 'Destino', fieldname: 'destino'},
    { caption: 'Activo', fieldname: 'swacti', tipo:'cell-render' }
]

export const datatableLibroContablePeriodo:TableData[] = [
    { caption: 'ID', fieldname: 'codlib'},
    { caption: 'Año', fieldname: 'anno'},
    { caption: 'Mes', fieldname: 'mes' },
    { caption: 'Secuencia', fieldname: 'secuencia'},
    { caption: 'Activo', fieldname: 'swacti', tipo:'cell-render' }
]

export const datatableLibroContableClases: TableData[] = [
    { caption: 'Clase', fieldname: 'clase' },
    { caption: 'Nombre', fieldname: 'nombre' },
    { caption: 'Decimal', fieldname: 'vreal', tipo:'decimal' },
    { caption: 'Cadena', fieldname: 'vstrg' },
    { caption: 'Caracter', fieldname: 'vchar' },
    { caption: 'Fecha', fieldname: 'vdate', tipo:'date' },
    { caption: 'Hora', fieldname: 'vtime' },
    { caption: 'Entero', fieldname: 'ventero' }
  ]