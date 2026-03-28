import { TableData } from "ng-components-tsi"

export const datatableConsultasContabilidadCuenta: TableData[] = [
    { caption: 'Mes', fieldname: 'desmes', swmobile: true },
    { caption: 'Debe', fieldname: 'debe01', tipo: 'decimal', swmobile: true, totalizable:true, group:'Moneda Nacional (MN)' },
    { caption: 'Haber', fieldname: 'haber01', tipo: 'decimal', swmobile: true, totalizable:true, group:'Moneda Nacional (MN)' },
    { caption: 'Deudor', fieldname: 'deudor01', tipo: 'decimal', swmobile: true, totalizable:true, group:'Moneda Nacional (MN)' },
    { caption: 'Acreedor', fieldname: 'acreedor01', tipo: 'decimal', swmobile: true, totalizable:true, group:'Moneda Nacional (MN)' },
    { caption: 'Debe', fieldname: 'debe02', tipo: 'decimal', swmobile: true, totalizable:true, group:'Moneda Extranjera (ME)' },
    { caption: 'Haber', fieldname: 'haber02', tipo: 'decimal', swmobile: true, totalizable:true, group:'Moneda Extranjera (ME)' },
    { caption: 'Deudor', fieldname: 'deudor02', tipo: 'decimal', swmobile: true, totalizable:true, group:'Moneda Extranjera (ME)' },
    { caption: 'Acreedor', fieldname: 'acreedor02', tipo: 'decimal', swmobile: true, totalizable:true, group:'Moneda Extranjera (ME)' }
]


export const datatableConsultasContabilidadCuentaMes: TableData[] = [
    { caption: 'Periodo', fieldname: 'periodo', swmobile: true },
    { caption: 'Mes', fieldname: 'desmes', swmobile: true},
    { caption: 'Cuenta', fieldname: 'cuenta',swmobile: true },
    { caption: 'Descripción', fieldname: 'nombre', swmobile: true},
    { caption: 'Debe MN', fieldname: 'debe01', tipo: 'decimal', swmobile: true },
    { caption: 'Haber MN', fieldname: 'haber01', tipo: 'decimal', swmobile: true },
    { caption: 'Debe ME', fieldname: 'debe02', tipo: 'decimal', swmobile: true },
    { caption: 'Haber ME', fieldname: 'haber02', tipo: 'decimal', swmobile: true }
]

export const datatableConsultasContabilidadCuentaMesDetalle: TableData[] = [
    { caption: 'Libro', fieldname: 'libro', swmobile: true },
    { caption: 'Periodo', fieldname: 'periodo', swmobile: true},
    { caption: 'Mes', fieldname: 'mes',swmobile: true },
    { caption: 'Asiento', fieldname: 'asiento', swmobile: true},
    { caption: 'Descripción', fieldname: 'deslib', swmobile: true },
    { caption: 'Concepto', fieldname: 'concep', swmobile: true },
    { caption: 'Debe MN', fieldname: 'debe01', tipo: 'decimal', swmobile: true },
    { caption: 'Haber MN', fieldname: 'haber01', tipo: 'decimal', swmobile: true },
    { caption: 'Debe ME', fieldname: 'debe02', tipo: 'decimal', swmobile: true },
    { caption: 'Haber ME', fieldname: 'haber02', tipo: 'decimal', swmobile: true }
]

export const datatableConsultasContabilidadCuentaAsiento: TableData[] = [
    { caption: 'Asiento', fieldname: 'asiento', swmobile: true },
    { caption: 'Cuenta', fieldname: 'cuenta', swmobile: true},
    { caption: 'Descripción', fieldname: 'nombre',swmobile: true },
    { caption: 'Concepto', fieldname: 'concep', swmobile: true},
    { caption: 'D/H', fieldname: 'dh', swmobile: true },
    { caption: 'Debe MN', fieldname: 'debe01', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Haber MN', fieldname: 'haber01', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Debe ME', fieldname: 'debe02', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Haber ME', fieldname: 'haber02', tipo: 'decimal', swmobile: true, totalizable:true }
]

