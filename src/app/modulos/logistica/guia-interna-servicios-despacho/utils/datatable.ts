import { TableData } from "ng-components-tsi";

export const datatableGuiaInternaServiciosDespacho: TableData[] = [
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Situación', fieldname: 'situacNombre' },
    { caption: 'Nro Adj', fieldname: 'countadj' },
    { caption: 'Serie', fieldname: 'serie', swmobile: true },
    { caption: 'Número', fieldname: 'numero', swmobile: true },
    { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Razón social', fieldname: 'razonsocial', swmobile: true },
    { caption: 'Moneda', fieldname: 'moneda', swmobile: true },
    { caption: 'ID', fieldname: 'id' },
    { caption: 'Motivo', fieldname: 'codmot' },
    { caption: 'Desc. Motivo', fieldname: 'desmot' },
    { caption: 'Venta Inafecto', fieldname: 'monina', tipo: 'decimal' },
    { caption: 'Venta Afecto', fieldname: 'monafe', tipo: 'decimal' },
    { caption: 'I.G.V.', fieldname: 'monigv', tipo: 'decimal' },
    { caption: 'Precio Venta', fieldname: 'preven', tipo: 'decimal', swmobile: true }
]

export const datatableBusquedaEtiquetas: any[] = [
    { caption: 'IT.', fieldname: 'numite', visible: true },
    { caption: 'Material', fieldname: 'codart', visible: true },
    { caption: 'Descripción', fieldname: 'desart', visible: true },
    { caption: 'Cantidad', fieldname: 'cantid', visible: true },
    { caption: 'Etiquetas', fieldname: 'cantidimp', width: 50, tipo: 'input-number', visible: true }
]