import { TableData } from "ng-components-tsi"

export const dataTableMantenimientoTransportista: TableData[] = [
    { caption: 'ID', fieldname: 'codtra', swmobile: true },
    { caption: 'Descripción', fieldname: 'descri', swmobile: true },
    { caption: 'Teléfono', fieldname: 'telefono', swmobile: true },
    { caption: 'Licencia', fieldname: 'licencia', swmobile: true },
    { caption: 'Certificado', fieldname: 'certificado', swmobile: true },
    { caption: 'Defecto', fieldname: 'defaul', swmobile: true, tipo: 'cell-render' },
    { caption: 'Activo', fieldname: 'activo', swmobile: true, tipo: 'cell-render' }
]