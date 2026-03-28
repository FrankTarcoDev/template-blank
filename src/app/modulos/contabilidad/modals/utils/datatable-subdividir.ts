import { TableData } from "ng-components-tsi";

export const datatableSubdividirItemContabilidad: TableData[] = [
    { caption: 'Item', fieldname: 'item', swmobile:true, visible:true, width:80  },
    // { caption: 'Cuenta', fieldname: 'cuenta', swmobile:true, visible:true },
    { caption: 'Desc. Cuenta', fieldname: 'descuenta', swmobile:true, visible:true },
    { caption: 'Concepto', fieldname: 'concep', swmobile:true, visible:true ,  width:450},
    { caption: 'Centro costo', fieldname: 'ccosto', swmobile:true, visible:true, width:200 },
    { caption: 'Sub centro costo', fieldname: 'subcco', swmobile:true, visible:true, width:200 },
    { caption: 'Proyecto', fieldname: 'proyec', swmobile:true, visible:true, width:200 },
    { caption: 'Importe', fieldname: 'importe', swmobile:true, visible:true, width:200  },
    { caption: 'Cliente', fieldname: 'codclir', swmobile:true, visible:true, width:200  },
    { caption: 'Sede', fieldname: 'codenv', visible:true, width:200  }
]