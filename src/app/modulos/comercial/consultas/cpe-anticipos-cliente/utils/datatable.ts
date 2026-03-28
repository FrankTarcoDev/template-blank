import { TableData } from "ng-components-tsi";

export const datatableFactoresAnticiposClientes: TableData[] = [
    { caption: 'Numint', fieldname: 'NUMINT', swmobile: true },
    { caption: 'T. Doc', fieldname: 'TIPDOC' },
    { caption: 'T. Docum', fieldname: 'DESDOC', swmobile: true },
    { caption: 'Serie', fieldname: 'SERIE', swmobile: true },
    { caption: 'N° Documento', fieldname: 'NUMDOC', swmobile: true },
    { caption: 'F. Emisión', fieldname: 'FEMISI', tipo: 'fecha' },
    { caption: 'Cod. Cliente', fieldname: 'CODCLI' },
    { caption: 'Nombre o Razón social', fieldname: 'RAZONC', swmobile: true },
    { caption: 'Mon.', fieldname: 'SIMBOLO', swmobile: true },
    { caption: 'Total', fieldname: 'PREVEN', tipo: 'decimal', swmobile: true },
    { caption: 'Aplicado', fieldname: 'FACTURADO', tipo: 'decimal' },
    { caption: 'Saldo', fieldname: 'SALDO', tipo: 'decimal' },
    { caption: 'F.E', fieldname: 'FEMISIAP', tipo: 'fecha' },
    { caption: 'Tip.Doc.Apli.', fieldname: 'TIPDOCAP' },
    { caption: 'Serie Apli.', fieldname: 'SERIEAP' },
    { caption: 'Número Apli.', fieldname: 'NUMDOCAP' },
    { caption: 'Importe Apli.', fieldname: 'IMPORTEAP', tipo: 'decimal' }
]