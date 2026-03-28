import { TableData } from "ng-components-tsi"

export const dataTableKanban: TableData[] = [
    { caption: 'Código', fieldname: 'codkan', swmobile: true },
    { caption: 'Descripción', fieldname: 'deskan', swmobile: true },
    { caption: 'Tipo de inventario', fieldname: 'dtipinv', swmobile: true },
    { caption: 'Almacén', fieldname: 'desalm', swmobile: true },
    { caption: 'Activo', fieldname: 'swacti', tipo: 'cell-render', swmobile: true }
]

export const dataTableDetalleKanban = [
    { caption: 'Ítem', fieldname: 'positi', visible: true },
    { caption: 'Activo', fieldname: 'swacti', tipo: 'input-checkbox', visible: true },
    { caption: 'Código', fieldname: 'codart', tipo: 'input', visible: true },
    { caption: 'Artículo', fieldname: 'desart', visible: true },
    { caption: 'Stock óptimo', fieldname: 'cantidmax', tipo: 'input-decimal', pipe: '1.2-2', visible: true },
    { caption: 'Stock mínimo', fieldname: 'cantidmin', tipo: 'input-decimal', pipe: '1.2-2', visible: true }
]