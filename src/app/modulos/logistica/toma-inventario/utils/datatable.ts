import { TableData } from 'ng-components-tsi';

export const datatableTomaInventario: TableData[] = [
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Situación', fieldname: 'situacNombre', swmobile: true },
    { caption: 'Serie', fieldname: 'serie', swmobile: true },
    { caption: 'Número', fieldname: 'numero', swmobile: true },
    { caption: 'Motivo', fieldname: 'motivo' },
    { caption: 'Tip. Inv', fieldname: 'optipinv' },
    { caption: 'Desc. Inv', fieldname: 'dtipinv', swmobile: true },
    { caption: 'Cod. Almacén', fieldname: 'codalm' },
    { caption: 'Desc. Almacén', fieldname: 'almacen', swmobile: true },
    { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha', swmobile: true },
    { caption: 'Moneda', fieldname: 'moneda', swmobile: true }
]

export const datatableDetalleTomaInventarioMensual: TableData[] = [
    { caption: 'Item', fieldname: 'numite' },
    { caption: 'Código de artículo', fieldname: 'codart' },
    { caption: 'Descripción de artículo', fieldname: 'desart' },
    { caption: 'Cant/Piez/Tram', fieldname: 'dd_piezas' },
    { caption: 'Largo', fieldname: 'dd_largo' },
    { caption: 'Chasis', fieldname: 'chasis' },
    { caption: 'Motor', fieldname: 'motor' },
    { caption: 'Stock físico', fieldname: 'cantid', tipo: 'decimal', decimales: 2 },
    { caption: 'Stock kardex', fieldname: 'canped', tipo: 'decimal', decimales: 2 },
    { caption: 'Und.', fieldname: 'undmed' },
    { caption: 'Costo unitario', fieldname: 'preuni', tipo: 'decimal', decimales: 2 },
    { caption: 'Costo total S/.', fieldname: 'costot01', tipo: 'decimal', decimales: 2 },
    { caption: 'Costo total US$.', fieldname: 'costot02', tipo: 'decimal', decimales: 2 },
]