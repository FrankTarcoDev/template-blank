import { TableData } from "ng-components-tsi";

export const datatableConsultasContabilidadCentroCosto: TableData[] = [
    { caption: 'Código', fieldname: 'tipgas', swmobile: true },
    { caption: 'Descripción', fieldname: 'descri', swmobile: true },
    { caption: 'Apertura', fieldname: 'aperturad01', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Enero', fieldname: 'enero', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Febrero', fieldname: 'febrero', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Marzo', fieldname: 'marzo', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Abril', fieldname: 'abril', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Mayo', fieldname: 'mayo', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Junio', fieldname: 'junio', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Julio', fieldname: 'julio', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Agosto', fieldname: 'agosto', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Septiembre', fieldname: 'septiembre', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Octubre', fieldname: 'octubre', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Noviembre', fieldname: 'noviembre', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Diciembre', fieldname: 'diciembre', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Total', fieldname: 'total', tipo: 'decimal', swmobile: true, totalizable:true }
]

export const datatableConsultasContabilidadCentroCostoDetalle: TableData[] = [
    { caption: 'Cuenta', fieldname: 'cuenta', swmobile: true },
    { caption: 'Nombre', fieldname: 'nombre', swmobile: true },
    { caption: 'Apertura', fieldname: 'apertura', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Enero', fieldname: 'enero', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Febrero', fieldname: 'febrero', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Marzo', fieldname: 'marzo', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Abril', fieldname: 'abril', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Mayo', fieldname: 'mayo', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Junio', fieldname: 'junio', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Julio', fieldname: 'julio', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Agosto', fieldname: 'agosto', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Septiembre', fieldname: 'septiembre', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Octubre', fieldname: 'octubre', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Noviembre', fieldname: 'noviembre', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Diciembre', fieldname: 'diciembre', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Total', fieldname: 'total', tipo: 'decimal', swmobile: true, totalizable:true }
]

export const datatableConsultasContabilidadCentroCostoCuentaDetalle: TableData[] = [
    { caption: 'Periodo', fieldname: 'periodo', swmobile: true },
    { caption: 'Mes', fieldname: 'mes', swmobile: true },
    { caption: 'Libro', fieldname: 'libro', swmobile: true},
    { caption: 'Asiento', fieldname: 'asiento', swmobile: true},
    { caption: 'Descripción', fieldname: 'deslib',  swmobile: true},
    { caption: 'Concepto', fieldname: 'concep', swmobile: true},
    { caption: 'Debe', fieldname: 'd01', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Haber', fieldname: 'h01', tipo: 'decimal', swmobile: true, totalizable:true }
]

export const datatableConsultasContabilidadCentroCostoAsientoDetalle: TableData[] = [
    { caption: 'Asiento', fieldname: 'asiento', swmobile: true },
    { caption: 'Cuenta', fieldname: 'cuenta', swmobile: true },
    { caption: 'Nombre', fieldname: 'nombre', swmobile: true},
    { caption: 'Concepto', fieldname: 'concep', swmobile: true},
    { caption: 'D/H', fieldname: 'dh',  swmobile: true},
    { caption: 'Debe MN', fieldname: 'debe01', tipo: 'decimal', swmobile: true, totalizable: true},
    { caption: 'Haber MN', fieldname: 'haber01', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Debe ME', fieldname: 'debe02', tipo: 'decimal', swmobile: true, totalizable:true },
    { caption: 'Haber ME', fieldname: 'haber02', tipo: 'decimal', swmobile: true, totalizable:true }
]