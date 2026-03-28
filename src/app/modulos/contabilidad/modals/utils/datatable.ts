import { TableData } from "ng-components-tsi";

export const datatableModalSaldoCuentas: TableData[] = [
    { caption: 'Doc.', fieldname: 'ABREVI', swmobile:true },
    { caption: 'Código', fieldname: 'CODIGO', swmobile:true },
    { caption: 'Cuenta', fieldname: 'CUENTA', swmobile:true },
    { caption: 'Serie', fieldname: 'SERIE', swmobile:true },
    { caption: 'Numero', fieldname: 'NUMERO', swmobile:true },
    { caption: 'Fecha', fieldname: 'FECHA', tipo:'fecha', swmobile:true },
    { caption: 'Saldo MN', fieldname: 'SALDO01', tipo:'decimal', width:150 },
    { caption: 'Saldo ME', fieldname: 'SALDO02', tipo:'decimal', width:150, swmobile:true },
    { caption: 'Moneda', fieldname: 'MONEDA', swmobile:true },
    { caption: 'Nombre', fieldname: 'NOMBRE', swmobile:true },
    { caption: 'Razon social', fieldname: 'RAZON', swmobile:true }
]

export const datatableModalSaldoCuentasSimple = [
    { caption:'', fieldname:'ID', tipo:'radio-input', event:true},
    ...datatableModalSaldoCuentas
]

export const datatableDetalleFlujoCaja: TableData[] = [
    { caption: 'Concepto', fieldname: 'concep', swmobile:true, visible:true, width:200 },
    { caption: 'Cuenta', fieldname: 'cuenta', swmobile:true, visible:true },
    { caption: 'DH', fieldname: 'dh', swmobile:true, visible:true },
    { caption: 'Importe', fieldname: 'importe', tipo:'decimal', swmobile:true, visible:true },
    { caption: 'Moneda', fieldname: 'tipmon', swmobile:true, visible:true },
    { caption: 'Importe S/', fieldname: 'impor01', tipo:'decimal', swmobile:true, visible:true },
    { caption: 'Importe US$', fieldname: 'impor02', tipo:'decimal', visible:true },
    { caption: 'Unidad de negocio', fieldname: 'coduni', swmobile:true, visible:true, width:180 },
    { caption: 'Flujo de Caja', fieldname: 'codflu', swmobile:true, visible:true, width:180 }
]