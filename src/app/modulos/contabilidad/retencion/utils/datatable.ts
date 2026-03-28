import { MONEDAMAP } from "@shared/utils/general/constantes-contabilidad";
import { TableData } from "ng-components-tsi";

export const datatableRetenciones: TableData[] = [
    { caption: 'Numint', fieldname: 'numint', swmobile:true },
    { caption: 'Serie', fieldname: 'serie', swmobile:true },
    { caption: 'Numero', fieldname: 'numero', swmobile:true },
    { caption: 'Planilla', fieldname: 'planilla', swmobile:true },
    { caption: 'Situac', fieldname: 'situac', tipo: 'cell-render', swmobile:true },
    { caption: 'Estado F.E.', fieldname: 'situacfe', tipo: 'cell-render', swmobile:true },
    { caption: 'Cod. Proveedor', fieldname: 'codigo' },
    { caption: 'Razon social', fieldname: 'razonc', swmobile:true },
    { caption: 'Fecha emisión', fieldname: 'femisi', tipo: 'date', swmobile:true  },
    { caption: 'Moneda', fieldname:'moneda', swmobile:true }
]

// DETALLE

export const datatableRetencionesDetalle = (moneda:string):TableData[] => [
    { caption: 'Item', fieldname: 'item', swmobile:true, visible:true },
    { caption: 'T.Doc', fieldname: 'tdocum', swmobile:true, visible:true },
    { caption: 'Serie', fieldname: 'serie', swmobile:true, visible:true },
    { caption: 'Número', fieldname: 'numero', swmobile:true, visible:true },
    { caption: `Pago ${MONEDAMAP[moneda] ?? ''}`, fieldname: 'pago', visible:true },
    { caption: 'Pago M.N.', fieldname: 'pago01', tipo:'decimal', visible:true },
    { caption: 'Pago M.E.', fieldname:'pago02' , tipo:'decimal', visible: true},
    { caption: 'Retención', fieldname: 'retencion', tipo:'decimal', visible:true },
    { caption: 'Retención M.N', fieldname: 'retencion01', tipo:'decimal', visible:true },
    { caption: 'Retención M.E', fieldname: 'retencion02', tipo:'decimal', visible:true }
]
