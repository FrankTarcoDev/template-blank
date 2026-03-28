import { TableData } from "ng-components-tsi";
import { LibrosContables } from "@contabilidad/mantener-asiento/utils/constantes";

export const datatableRegistroComprasSire: TableData[] = [
    { caption: 'TipDoc', fieldname: 'tdocum', swmobile:true, visible:true },
    { caption: 'Serie', fieldname: 'nserie', swmobile:true, visible:true },
    { caption: 'Numero', fieldname: 'numero', swmobile:true, visible:true },
    { caption: 'Fecha Emisión', fieldname: 'femisi', tipo:'fecha', swmobile:true, visible:true },
    { caption: 'Cod.Proveedor', fieldname: 'codpro', visible:true },
    { caption: 'Razón Social', fieldname: 'razon', visible:true },
    { caption: 'Bien y Servicio', fieldname:'bienser' , visible: true, width:200},
    { caption: 'Cod.Motivo', fieldname: 'motivo', visible:true, width:200 },
    { caption: 'SwAfeccion', fieldname: 'swafeccion', visible:true, width: 200 },
    { caption: 'Concepto', fieldname: 'concep', visible:true, width:350 },
    { caption: 'Cta Gasto', fieldname: 'ctagasto', visible:true, width:200 },
    { caption: 'Cta C.Costo', fieldname: 'ccosto', visible:true, width:200 },
    { caption: 'subCCostro', fieldname: 'subccosto', visible:true, width:200 },
    { caption: 'Proyecto', fieldname: 'proyec', visible:true, width:200 },
    { caption: 'Centro de costo', fieldname: 'codclir', visible:true },
    { caption: 'Sede', fieldname: 'codenv', visible:true },
    { caption: 'Tipo Cambio', fieldname: 'tcamb01', tipo:'decimal', decimales:3, visible:true },
    { caption: 'Cuenta', fieldname: 'cuenta', swmobile:true, visible:true },
    { caption: 'DH', fieldname: 'dh', swmobile:true, visible:true },
    { caption: 'Factor', fieldname: 'factor', visible:true },
    { caption: 'Dias', fieldname: 'dias', visible:true },
    { caption: 'F.Vencimiento', fieldname: 'fvenci', tipo:'fecha', visible:true },
    { caption: 'Moneda', fieldname: 'moneda', visible:true },
    { caption: 'Importe', fieldname: 'importe', tipo:'decimal', visible:true },
    { caption: 'Importe MN', fieldname: 'impor01', tipo:'decimal', visible:true },
    { caption: 'Importe ME', fieldname: 'impor02', tipo:'decimal', swmobile:true, visible:true },
    { caption: 'Base', fieldname: 'base', tipo:'decimal', visible:true },
    { caption: 'Base MN', fieldname: 'base01', tipo:'decimal', visible:true },
    { caption: 'Base ME', fieldname: 'base02', tipo:'decimal', visible:true },
    { caption: 'IGV', fieldname: 'igv', tipo:'decimal', visible:true },
    { caption: 'IGV MN', fieldname: 'igv01', tipo:'decimal', visible:true},
    { caption: 'IGV ME', fieldname: 'igv02', tipo:'decimal', visible:true },
    { caption: 'Otrtri', fieldname: 'otrtri', tipo:'decimal', visible:true },
    { caption: 'Otrtri MN', fieldname: 'otrtri01', tipo:'decimal', visible:true},
    { caption: 'Otrtri ME', fieldname: 'otrtri02', tipo:'decimal', visible:true },
    { caption: 'Nogravado', fieldname: 'nogravado', tipo:'decimal', visible:true },
    { caption: 'Nogravado MN', fieldname: 'nogravado01', tipo:'decimal', visible:true},
    { caption: 'Nogravado ME', fieldname: 'nogravado02', tipo:'decimal', visible:true }
]

const filterColumns = ['bienser','motivo', 'swafeccion']

export const datatableRegistroComprasSireDinamico = (libro:string): TableData[] => {
    const list = libro != LibrosContables.HONORARIOS_PROFESIONALES 
    ? datatableRegistroComprasSire 
    : datatableRegistroComprasSire.filter(dt => !filterColumns.includes(dt.fieldname))
    return list
} 
