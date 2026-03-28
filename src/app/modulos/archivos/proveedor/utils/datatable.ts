import { TableData } from "ng-components-tsi";


export const dataTableProveedorClasesArticulo: TableData[] = [
    { caption: 'Clase', fieldname: 'clase' },
    { caption: 'Descripción', fieldname: 'clase', tipo: 'cell-render' },
    { caption: 'Código', fieldname: 'codigo' },
    { caption: 'Descripción', fieldname: 'descri' },
    { caption: 'Abreviatura', fieldname: 'abrevi' },
    { caption: 'Activo', fieldname: 'situac', tipo: 'cell-render' }
]

export const dataTableProveedorDefectoCompras: TableData[] = [
    { caption: 'Clase', fieldname: 'clase' },
    { caption: 'Descripción', fieldname: 'desclase' },
    { caption: 'Valor', fieldname: 'valor' },
    { caption: 'Activo', fieldname: 'situac', tipo: 'cell-render' }
]