import { TableData } from "ng-components-tsi";

export const datatableCorrigeDatosAsiento: TableData[] = [
    { caption: 'Planilla', fieldname: 'planilla', swmobile:true, visible:true },
    { caption: 'Item', fieldname: 'itemPlanilla', swmobile:true, visible:true },
    { caption: 'Concepto', fieldname: 'concep', swmobile:true, visible:true },
    { caption: 'Código', fieldname: 'codigo', swmobile:true, visible:true, width:150 },
    { caption: 'T.Doc.', fieldname: 'tdocum', visible:true, width:250 },
    { caption: 'Serie', fieldname: 'serie', visible:true, width:150 },
    { caption: 'Número', fieldname:'numero' , visible: true, width:150},
    { caption: 'F.Emisión', fieldname: 'fdocum', visible:true },
    { caption: 'Debe MN', fieldname: 'debe01', tipo:'decimal', visible:true },
    { caption: 'Haber MN', fieldname: 'haber01', tipo:'decimal', visible:true },
    { caption: 'Debe ME', fieldname: 'debe02', tipo:'decimal', visible:true },
    { caption: 'Haber ME', fieldname: 'haber02', tipo:'decimal', visible:true }
]
