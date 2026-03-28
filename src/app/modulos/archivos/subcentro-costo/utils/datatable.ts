import { TableData } from "ng-components-tsi"

export const dataTableMantenimientoSubcentroCostos: TableData[] = [
    { caption: 'Código', fieldname: 'codcli', swmobile: true },
    { caption: 'Descripción', fieldname: 'descri', swmobile: true },
    { caption: 'Activo', fieldname: 'clase_01', tipo: 'cell-render', swmobile: true }
]

export const dataTableClaseSubcentroCostos: TableData[] = [
    { caption: 'Clase', fieldname: 'clase' },
    { caption: 'Descripción', fieldname: 'desclase' },
    { caption: 'Código', fieldname: 'codigo' },
    { caption: 'Desc. Codigo', fieldname: 'descodigo' }
]