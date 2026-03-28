import { TableData } from "ng-components-tsi";

export const datatableSaldosBanco: TableData[] = [
    { caption: 'Cuenta', fieldname: 'cuenta', swmobile:true },
    { caption: 'Descripción', fieldname: 'dcuenta',  swmobile:true },
    { caption: 'Periodo', fieldname: 'periodo' ,swmobile:true },
    { caption: 'Mes', fieldname: 'mes' },
    { caption: 'Debe MN', fieldname: 'debe01', tipo:'decimal', swmobile:true },
    { caption: 'Haber MN', fieldname: 'haber01', tipo:'decimal', swmobile:true },
    { caption: 'Debe ME', fieldname: 'debe02', tipo:'decimal', swmobile:true },
    { caption: 'Haber ME', fieldname: 'haber02', tipo:'decimal', swmobile:true }
]
