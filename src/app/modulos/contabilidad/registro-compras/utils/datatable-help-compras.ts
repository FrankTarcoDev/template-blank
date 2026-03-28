import { TableData } from "ng-components-tsi";
import { HELPCOMPRAS } from "../features/md-help-registro-compras/md-help-registro-compras.component";

export const datatableHelpComprasCaja: TableData[] = [
    { caption: 'Situac.', fieldname: 'situac', tipo: 'cell-render' },
    { caption: 'Numint', fieldname: 'numint' },
    { caption: 'Serie', fieldname: 'nserie', swmobile: true },
    { caption: 'Numero', fieldname: 'numero', swmobile: true },
    { caption: 'Cod.Proveedor', fieldname: 'codpro' },
    { caption: 'Razón social', fieldname: 'razon' },
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha', swmobile: true },
    { caption: 'Importe', fieldname: 'importe', tipo: 'decimal', swmobile: true },
    { caption: 'Concepto', fieldname: 'concep' }
]

export const datatableHelpComprasRetencion: TableData[] = [
    { caption: 'Docume', fieldname: 'docume' },
    { caption: 'Serie', fieldname: 'nserie', swmobile: true },
    { caption: 'Numero', fieldname: 'numero', swmobile: true },
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha', swmobile: true },
    { caption: 'F. Vencimiento', fieldname: 'fvenci', tipo: 'fecha', swmobile: true },
    { caption: 'Moneda', fieldname: 'moneda' },
    { caption: 'Importe', fieldname: 'importe', tipo: 'decimal', swmobile: true },
    { caption: 'Importe MN', fieldname: 'impor01', tipo: 'decimal', swmobile: true },
    { caption: 'Importe ME', fieldname: 'impor02', tipo: 'decimal', swmobile: true },
    { caption: 'Serie Ret.', fieldname: 'serieret' },
    { caption: 'Numero Ret.', fieldname: 'numeroret' },
]

export function getDatatableHelpCompras(tipo: number): TableData[] {
    if(tipo == HELPCOMPRAS.CAJA_CHICA) return datatableHelpComprasCaja;
    if(tipo == HELPCOMPRAS.RETENCION) return datatableHelpComprasRetencion;
    return [];
}