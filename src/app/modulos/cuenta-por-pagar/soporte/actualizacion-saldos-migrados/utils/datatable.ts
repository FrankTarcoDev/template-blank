import { TableData } from "ng-components-tsi";

export const datatableSaldosMigradosCxp: TableData[] = [
    { caption: 'Tipo', fieldname: 'tipo', swmobile:true},
    { caption: 'Docu', fieldname: 'docu', swmobile:true },
    { caption: 'Tip.Doc', fieldname: 'tipdocAbrevi', swmobile:true },
    { caption: 'Serie', fieldname: 'serie',swmobile:true },
    { caption: 'Numero', fieldname: 'numero',swmobile:true  },
    { caption: 'Cuenta', fieldname: 'cuenta',swmobile:true },
    { caption: 'D/H', fieldname: 'dh', swmobile:true },
    { caption: 'Referencia', fieldname: 'refere01'},
    { caption: 'F. Emisión', fieldname: 'femisi', tipo:'fecha', swmobile:true },
    { caption: 'F. Vencimiento', fieldname: 'fvenci', tipo:'fecha' },
    { caption: 'F. Cancelación', fieldname: 'fcance', tipo:'fecha' },
    { caption: 'Dias Mora', fieldname: 'mora' },
    { caption: 'Moneda', fieldname: 'tipmon',swmobile:true },
    { caption: 'Importe original', fieldname: 'importe', tipo:'decimal', swmobile:true },
    { caption: 'Saldo', fieldname: 'saldo', tipo:'decimal', swmobile:true },
    { caption: 'T.Cambio', fieldname: 'tipcam', tipo:'decimal', decimales:3 }
]
