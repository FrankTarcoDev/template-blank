import { TableData } from "ng-components-tsi";

export const datatableRegistroComprasValidaSire: TableData[] = [
    { caption: 'Reg.Com', fieldname: 'estado', tipo:'cell-render', swmobile: true },

    { caption: 'TipDoc', fieldname: 'tdocum', swmobile: true },
    { caption: 'Serie', fieldname: 'nserie', swmobile: true },
    { caption: 'Numero', fieldname: 'numero', swmobile: true },
    { caption: 'Fecha Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Fecha Emisión TSI', fieldname: 'femisicom', tipo: 'fecha' },

    { caption: 'Cod.Proveedor', fieldname: 'codpro' },
    { caption: 'Razón Social', fieldname: 'razon' },

    { caption: 'Excluir', fieldname: 'excluir' },

    { caption: 'Situac.', fieldname: 'situac' },

    { caption: 'Moneda', fieldname: 'moneda' },
    { caption: 'Importe', fieldname: 'importe', tipo: 'decimal' },
    { caption: 'Importe TSI', fieldname: 'importecom', tipo: 'decimal' },
    { caption: 'Tipo Cambio', fieldname: 'tcamb01', tipo: 'decimal', decimales: 3 },
    { caption: 'DH', fieldname: 'dh' },


]