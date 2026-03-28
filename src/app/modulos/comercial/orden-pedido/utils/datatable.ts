import { TableData } from "ng-components-tsi";

export const datatableOrdenPedido: TableData[] = [
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Situación', fieldname: 'situacNombre', swmobile: true },
    { caption: 'Nro Adj', fieldname: 'countadj' },
    { caption: 'Estado', fieldname: 'situacda', tipo: 'cell-render', swmobile: true },
    { caption: 'Motivo', fieldname: 'desmot' },
    { caption: 'Serie', fieldname: 'serie', swmobile: true },
    { caption: 'Número', fieldname: 'numero', swmobile: true },
    { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'F.Proyectada', fieldname: 'fproye', tipo: 'fecha' },
    { caption: 'Razón social', fieldname: 'razonsocial', swmobile: true },
    { caption: 'Moneda', fieldname: 'moneda', swmobile: true },
    { caption: 'Venta Inafecto', fieldname: 'monina', tipo: 'decimal' },
    { caption: 'Venta Afecto', fieldname: 'monafe', tipo: 'decimal' },
    { caption: 'I.G.V.', fieldname: 'monigv', tipo: 'decimal' },
    { caption: 'Precio Venta', fieldname: 'preven', tipo: 'decimal', swmobile: true }
]