import { TableData } from "ng-components-tsi";

export const dataTableMantenimientoClaseArticulo: TableData[] = [
    { caption: 'Clase', fieldname: 'clase', swmobile: true },
    { caption: 'Descripción', fieldname: 'descri', swmobile: true },
    { caption: 'Secuencia', fieldname: 'secuen', tipo: 'cell-render' },
    { caption: 'Longitud', fieldname: 'longit', position: 'end', swmobile: true },
    { caption: 'Obligatorio', fieldname: 'obliga', tipo: 'cell-render' },
    { caption: 'Activo', fieldname: 'situac', tipo: 'cell-render', swmobile: true },
    { caption: 'Inc. Cert.', fieldname: 'inccert', tipo: 'cell-render', swmobile: true },
    { caption: 'Correlativo', fieldname: 'swcorr' },
    { caption: 'Nro. Correlativo', fieldname: 'correl' }
]

export const dataTableMantenimientoCodigosArticulo: TableData[] = [
    { caption: 'ID', fieldname: 'codigo' },
    { caption: 'Descripción', fieldname: 'descri', swmobile: true },
    { caption: 'Abreviatura', fieldname: 'abrevi' },
    { caption: 'Activo', fieldname: 'situac', tipo: 'cell-render', swmobile: true },
    { caption: 'Defecto', fieldname: 'swdefaul', tipo: 'cell-render' }
]