import { TableData } from "ng-components-tsi"

export const datatableComunicacionBaja: TableData[] = [
    { caption: '#Id', fieldname: 'idbaj', swmobile: true },
    { caption: 'Tipo de comunicación', fieldname: 'destipo', swmobile: true },
    { caption: 'Estado', fieldname: 'desestado', swmobile: true },
    { caption: 'Fecha de generación', fieldname: 'fgenera', tipo: 'fecha', swmobile: true },
    { caption: 'Fecha de resumen', fieldname: 'femisi', tipo: 'fecha', swmobile: true }
]

export const datatableResumenDiario: TableData[] = [
    { caption: '#Id', fieldname: 'idres', },
    { caption: 'Tipo de resumen', fieldname: 'destipo', swmobile: true },
    { caption: 'Estado', fieldname: 'desestado', swmobile: true },
    { caption: 'Fecha de generación', fieldname: 'fgenera', tipo: 'fecha', swmobile: true },
    { caption: 'Fecha de resumen', fieldname: 'femisi', tipo: 'fecha', swmobile: true }
]

export const datatableDetalleComunicacionBajaResumenDiario: TableData[] = [
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Serie', fieldname: 'series', swmobile: true },
    { caption: 'Número', fieldname: 'numdoc', swmobile: true },
    { caption: 'Situación', fieldname: 'estado', tipo: 'cell-render', swmobile: true },
    { caption: 'Tip.doc', fieldname: 'destipdoc', swmobile: true },
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha', swmobile: true }
]