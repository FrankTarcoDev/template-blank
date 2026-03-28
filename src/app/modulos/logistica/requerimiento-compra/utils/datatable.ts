import { TableData } from "ng-components-tsi";

export const datatableRequerimientoCompra: TableData[] = [
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Situación', fieldname: 'situacNombre' },
    { caption: 'Nro Adj', fieldname: 'countadj' },
    { caption: 'Serie', fieldname: 'serie', swmobile: true },
    { caption: 'Número', fieldname: 'numero', swmobile: true },
    { caption: 'Motivo', fieldname: 'desmot' },
    { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Razón social', fieldname: 'razonsocial', swmobile: true },
    { caption: 'Moneda', fieldname: 'moneda', swmobile: true },
    { caption: 'Venta Inafecto', fieldname: 'monina', tipo: 'decimal' },
    { caption: 'Venta Afecto', fieldname: 'monafe', tipo: 'decimal' },
    { caption: 'I.G.V.', fieldname: 'monigv', tipo: 'decimal' },
    { caption: 'Precio Venta', fieldname: 'preven', tipo: 'decimal', swmobile: true }
]

export const datatableKanban: TableData[] = [
    { caption: 'Código', fieldname: 'codkan' },
    { caption: 'Descripción', fieldname: 'deskan' },
    { caption: 'Tipo de inventario', fieldname: 'dtipinv' },
    { caption: 'Almacén', fieldname: 'desalm' }
]

export const datatableDetalleKanban: TableData[] = [
    { caption: 'Código', fieldname: 'codart' },
    { caption: 'Descripción', fieldname: 'desart' },
    { caption: 'Stock', fieldname: 'stock' },
    { caption: 'Cantidad pedir', fieldname: 'stockped' },
    { caption: 'Stock óptimo', fieldname: 'cantidmax' },
    { caption: 'Stock mínimo', fieldname: 'cantidmin' }
]