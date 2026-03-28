import { TableData } from "ng-components-tsi"

export const datatableConsultasContabilidadLibro: TableData[] = [
    { caption: 'Periodo', fieldname: 'periodo', swmobile: true },
    { caption: 'Libro', fieldname: 'libro', swmobile: true },
    { caption: 'Descripción', fieldname: 'descri', swmobile: true },
    { caption: 'Debe MN', fieldname: 'debesoles', tipo: 'decimal', swmobile: true },
    { caption: 'Haber MN', fieldname: 'habersoles', tipo: 'decimal', swmobile: true },
    { caption: 'Debe ME', fieldname: 'debedolar', tipo: 'decimal', swmobile: true },
    { caption: 'Haber ME', fieldname: 'haberdolar', tipo: 'decimal', swmobile: true },
]


export const datatableConsultasContabilidadLibro2: TableData[] = [
    { caption: 'Periodo', fieldname: 'periodo', swmobile: true },
    { caption: 'Mes', fieldname: 'desmes', swmobile: true},
    { caption: 'Libro', fieldname: 'libro',swmobile: true },
    { caption: 'Descripción', fieldname: 'descri', swmobile: true},
    { caption: 'Debe MN', fieldname: 'debesoles', tipo: 'decimal', swmobile: true },
    { caption: 'Haber MN', fieldname: 'habersoles', tipo: 'decimal', swmobile: true },
    { caption: 'Debe ME', fieldname: 'debedolar', tipo: 'decimal', swmobile: true },
    { caption: 'Haber ME', fieldname: 'haberdolar', tipo: 'decimal', swmobile: true }
]

export const datatableConsultasContabilidadLibro3: TableData[] = [
    { caption: 'Libro', fieldname: 'libro', swmobile: true },
    { caption: 'Periodo', fieldname: 'periodo', swmobile: true},
    { caption: 'Mes', fieldname: 'desmes',swmobile: true },
    { caption: 'Asiento', fieldname: 'asiento', swmobile: true},
    { caption: 'Descripción', fieldname: 'descri', swmobile: true },
    { caption: 'Concepto', fieldname: 'concep', swmobile: true },
    { caption: 'Debe MN', fieldname: 'debesoles', tipo: 'decimal', swmobile: true },
    { caption: 'Haber MN', fieldname: 'habersoles', tipo: 'decimal', swmobile: true },
    { caption: 'Debe ME', fieldname: 'debedolar', tipo: 'decimal', swmobile: true },
    { caption: 'Haber ME', fieldname: 'haberdolar', tipo: 'decimal', swmobile: true }
]

export const datatableConsultasContabilidadLibro4: TableData[] = [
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

