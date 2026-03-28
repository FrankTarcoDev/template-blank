import { TableData } from "ng-components-tsi";

export const datatableDetalleContabilizarCompras: TableData[] = [
    { caption: 'Item', fieldname: 'item' },
    { caption: 'Cuenta', fieldname: 'cuenta' },
    { caption: 'Desc.Cuenta', fieldname: 'descuenta' },
    { caption: 'Fecha', fieldname: 'fecha', tipo: 'fecha' },
    { caption: 'DH', fieldname: 'dh' },
    { caption: 'Debe M.N.', fieldname: 'debe01', tipo:'decimal' },
    { caption: 'Haber M.N.', fieldname: 'haber01', tipo:'decimal' },
    { caption: 'Debe M.E.', fieldname: 'debe02', tipo:'decimal' },
    { caption: 'Haber M.E.', fieldname: 'haber02', tipo:'decimal' },
    { caption: 'Moneda', fieldname: 'moneda' },
    { caption: 'Importe', fieldname: 'importe', tipo:'decimal' },
    { caption: '#Col', fieldname: 'regcomcol' },
    { caption: 'C.Costo', fieldname: 'ccosto' },
    { caption: 'Proyecto', fieldname: 'proyec' },
    { caption: 'Subcentro. Costo', fieldname: 'subcco' },
    { caption: 'Tipo Cambio MN', fieldname: 'tcambio01', tipo:'decimal', decimales:3 },
    { caption: 'Tipo Cambio ME', fieldname: 'tcambio02', tipo:'decimal', decimales:3 },
    { caption: 'Importe MN', fieldname: 'impor01', tipo:'decimal' },
    { caption: 'Importe ME', fieldname: 'impor02', tipo:'decimal' },
];
