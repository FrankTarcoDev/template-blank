import { TableData } from "ng-components-tsi";

export const datatableVentasFacturaGuia: TableData[] = [
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Documento', fieldname: 'dtipdoc' },
    { caption: 'Situación', fieldname: 'situacDesc', swmobile: true },
    { caption: 'Nro Adj', fieldname: 'countadj' },
    { caption: 'Estado F.E', fieldname: 'estadofe' },
    { caption: 'Serie', fieldname: 'series', swmobile: true },
    { caption: 'Número', fieldname: 'numdoc', swmobile: true },
    { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Cliente', fieldname: 'codcli' },
    { caption: 'Razón social', fieldname: 'razonc', swmobile: true },
    { caption: 'Moneda', fieldname: 'tipmon', swmobile: true },
    { caption: 'Venta Inafecto', fieldname: 'monina', tipo: 'decimal' },
    { caption: 'Venta Afecto', fieldname: 'monafe', tipo: 'decimal' },
    { caption: 'I.G.V.', fieldname: 'monigv', tipo: 'decimal' },
    { caption: 'Precio Venta', fieldname: 'preven', tipo: 'decimal', swmobile: true },
    { caption: 'Motivo', fieldname: 'desmot' },
    { caption: 'Referencia', fieldname: 'numped' },
    { caption: 'Cond. de pago', fieldname: 'desccpag' },
    { caption: 'Vendedor', fieldname: 'desven' },
    { caption: 'Comision %', fieldname: 'comisi' }
]