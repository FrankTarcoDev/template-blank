import { TableData } from "ng-components-tsi";

export const datatableTipoDocumento:TableData[] = [
    { caption: 'Codigo', fieldname: 'codigo'},
    { caption: 'Descripción', fieldname: 'descri'},
    { caption: 'Abreviatura', fieldname: 'abrevi' },
    { caption: 'Destino', fieldname: 'dh'},
    { caption: 'Valida doc. unico', fieldname:'swchkcompr010', tipo:'cell-render'},
    { caption: 'Factor', fieldname:'factor'},
    { caption: 'Tipo', fieldname:'cdocum'},
    { caption: 'Libro', fieldname:'clibro'},
    { caption: 'Requiere Inf. Adicional', fieldname:'rinfadi'},
    { caption: 'Signo', fieldname:'signo', tipo:'cell-render'},
    { caption: 'Activo', fieldname:'situac', tipo:'cell-render'},

]

export const datatableClaseTipoDocumento: TableData[] = [
    { caption:'Clase', fieldname: 'clase', swmobile:true},
    { caption:'Descripción', fieldname: 'claseDesc', swmobile:true},
    { caption:'Moneda', fieldname: 'moneda', swmobile:true},
    { caption:'Código', fieldname: 'codigo', swmobile:true},
    { caption:'Decimal', fieldname: 'vreal', tipo:'decimal', swmobile:true},
    { caption:'Entero', fieldname: 'ventero', swmobile:true},
    { caption:'Cadena', fieldname: 'vstrg', swmobile:true},
    { caption:'Caracter', fieldname: 'vchar', swmobile:true},
    { caption:'Fecha', fieldname: 'vdate', tipo:'fecha', swmobile:true},
    { caption:'Hora', fieldname: 'vtime', swmobile:true}
  ]