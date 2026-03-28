import { TableData } from "ng-components-tsi";

export const datatableGuiaRemision: TableData[] = [
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Situación', fieldname: 'situacDesc', swmobile: true },
    { caption: 'Nro Adj', fieldname: 'countadj' },
    { caption: 'Estado F.E', fieldname: 'estadofe', swmobile: true },
    { caption: 'Serie', fieldname: 'series', swmobile: true },
    { caption: 'Número', fieldname: 'numdoc', swmobile: true },
    { caption: 'Motivo', fieldname: 'desmot' },
    { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Razón social', fieldname: 'razonc', swmobile: true },
    { caption: 'Moneda', fieldname: 'tipmon', swmobile: true },
    { caption: 'Venta Inafecto', fieldname: 'monina', tipo: 'decimal' },
    { caption: 'Venta Afecto', fieldname: 'monafe', tipo: 'decimal' },
    { caption: 'I.G.V.', fieldname: 'monigv', tipo: 'decimal' },
    { caption: 'Precio Venta', fieldname: 'preven', tipo: 'decimal', swmobile: true }
]