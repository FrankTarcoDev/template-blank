import { TableData } from "ng-components-tsi";


export const datatableConsultaPlanCuentas: TableData[] = [
    { caption: 'Cuenta', fieldname: 'cuenta' },
    { caption: 'Descripción', fieldname: 'nombre', swmobile: true },
    { caption: 'D/H', fieldname: 'dh', swmobile: true },
    { caption: 'Imputable', fieldname: 'imputa', tipo: 'cell-render' },
    { caption: 'Cod. Análisis', fieldname: 'codtana' },
    { caption: 'Inc.Balance', fieldname: 'balance', tipo: 'cell-render' },
    { caption: 'C.Costo', fieldname: 'ccosto', tipo: 'cell-render' },
    { caption: 'Destino Auto.', fieldname: 'destino', tipo: 'cell-render' },
    { caption: 'Dest. Debe', fieldname: 'destid' },
    { caption: 'Dest. Haber', fieldname: 'destih' },
    { caption: 'Col.Compras', fieldname: 'desregcomcol' },
    { caption: 'Col.Balance', fieldname: 'desbalancecol' },
    { caption: 'Tip.Gasto', fieldname: 'destipgas' },
    { caption: 'Activo', fieldname: 'situac', tipo: 'cell-render' }
]

export const datatablePlanCuentasClases: TableData[] = [
    { caption: 'Clase', fieldname: 'clase' },
    { caption: 'Nombre', fieldname: 'claseDesc', swmobile: true },
    { caption: 'Código', fieldname: 'codigo', swmobile: true },
    { caption: 'Decimal', fieldname: 'vreal' },
    { caption: 'Cadena', fieldname: 'vstrg' },
    { caption: 'Caracter', fieldname: 'vchar' },
    { caption: 'Tiempo', fieldname: 'vtime' },
    { caption: 'Fecha.', fieldname: 'vdate' },
    { caption: 'Entero', fieldname: 'ventero' },
    { caption: 'Obligatorio', fieldname: 'obligatorio' }
]

export const dataTableSelectClase: TableData[] = [
    { caption: 'Código', fieldname: 'clase' },
    { caption: 'Descripción', fieldname: 'descri' }
]

export const datatablePlanCuentasAlternativa: TableData[] = [
    { caption: 'Clase', fieldname: 'clase' },
    { caption: 'Descripción', fieldname: 'claseDesc', swmobile: true },
    { caption: 'Código', fieldname: 'codigo', swmobile: true },
    { caption: 'Descripción', fieldname: 'descodigo' },
    { caption: 'Orden', fieldname: 'orden' },
    { caption: 'Comentario', fieldname: 'vstrg' },
    { caption: 'Caracter', fieldname: 'vchar' },
    { caption: 'Tiempo', fieldname: 'vtime' },
    { caption: 'Fecha', fieldname: 'vdate' },
    { caption: 'Entero', fieldname: 'ventero' }
]