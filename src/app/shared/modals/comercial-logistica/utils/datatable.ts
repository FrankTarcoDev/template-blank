import { TableData } from "ng-components-tsi"

export const dataTableConsultaKardexArticulo: TableData[] = [
    { caption: 'ID', fieldname: 'id' },
    { caption: 'Motivo', fieldname: 'desmot' },
    { caption: 'Almacén', fieldname: 'almacen' },
    { caption: 'Cliente', fieldname: 'codcli' },
    { caption: 'Razón social', fieldname: 'razonc' },
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Documento', fieldname: 'desdoc' },
    { caption: 'Comprobante', fieldname: 'comprobante' },
    { caption: 'Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Ingresos', fieldname: 'ingresos', tipo: 'cell-render' },
    { caption: 'Salidas', fieldname: 'salidas', tipo: 'cell-render' },
    { caption: 'Saldos', fieldname: 'saldocalculado', tipo: 'cell-render' },
    { caption: 'Costos Unit.(S/.)', fieldname: 'tcos01', tipo: 'decimal' },
    { caption: 'Costos Total(S/.)', fieldname: 'costot01', tipo: 'decimal' },
    { caption: 'Costos Unit.(US$)', fieldname: 'tcos02', tipo: 'decimal' },
    { caption: 'Costos Total(US$)', fieldname: 'costot02', tipo: 'decimal' },
    { caption: 'Etiqueta', fieldname: 'etiqueta' },
    { caption: 'Lote', fieldname: 'lote' },
    { caption: 'O.P.', fieldname: 'opnumdoc' },
    { caption: 'Calidad', fieldname: 'calidad' },
    { caption: 'Color', fieldname: 'color' },
    { caption: 'Ubicación', fieldname: 'ubicacion' }
]

export const dataTableResumen: TableData[] = [
    { caption: 'TI', fieldname: 'tipinv' },
    { caption: 'Código de artículo', fieldname: 'codart' },
    { caption: 'Descripción', fieldname: 'desart' },
    { caption: 'UND', fieldname: 'coduni' },
    { caption: 'Stock', fieldname: 'stock', tipo: 'decimal' }
]

export const dataTableDioptria: TableData[] = [
    { caption: 'TI', fieldname: 'tipinv' },
    { caption: 'UND', fieldname: 'coduni' },
    { caption: 'Dioptria', fieldname: 'ancho', tipo: 'decimal' },
    { caption: 'Stock', fieldname: 'stock', tipo: 'decimal' }
]

export const dataTableEtiqueta: TableData[] = [
    { caption: 'TI', fieldname: 'TIPINV' },
    { caption: 'Etiqueta', fieldname: 'ETIQUETA' },
    { caption: 'U.M.', fieldname: 'ABRUNIDAD' },
    { caption: 'Cant. Orig.', fieldname: 'CANTID_ORI', tipo: 'decimal' },
    { caption: 'Salidas', fieldname: 'SALIDA', tipo: 'decimal' },
    { caption: 'Saldo', fieldname: 'STOCK', tipo: 'decimal' },
    { caption: 'F. Ingreso', fieldname: 'FINGRESO', tipo: 'fecha' },
    { caption: 'F. Salida', fieldname: 'FSALIDA', tipo: 'fecha' },
    { caption: 'Almacén', fieldname: 'DESALM' },
    { caption: 'Lote', fieldname: 'LOTE' },
    { caption: 'Dioptría', fieldname: 'ANCHO', tipo: 'decimal' },
    { caption: 'Serie', fieldname: 'NROCARRETE' },
    { caption: 'F. Vencimiento', fieldname: 'FVENCI', tipo: 'fecha' }
]

export const dataTableMovimientos: TableData[] = [
    { caption: 'Documento', fieldname: 'abrdoc' },
    { caption: 'Serie', fieldname: 'series' },
    { caption: 'Nro. Documento', fieldname: 'numdoc' },
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Ing.', fieldname: 'ingresos', tipo: 'decimal' },
    { caption: 'Sal.', fieldname: 'salidas', tipo: 'decimal' },
    { caption: 'Saldo.', fieldname: 'diferenciaIS', tipo: 'decimal' },
    { caption: 'Motivo', fieldname: 'codmot' },
    { caption: 'Desc. Motivo', fieldname: 'desmot' },
    { caption: 'Código', fieldname: 'codcli' },
    { caption: 'Razón Social', fieldname: 'razonc' },
    { caption: 'Largo', fieldname: 'largo', tipo: 'decimal' },
    { caption: 'Cantidad', fieldname: 'cantid', tipo: 'decimal' },
    { caption: 'Moneda', fieldname: 'simbolo' },
    { caption: 'Precio Unitario', fieldname: 'preuni', tipo: 'decimal' },
    { caption: 'Importe', fieldname: 'importe', tipo: 'decimal' },
    { caption: 'Cod. Alm', fieldname: 'codalm' },
    { caption: 'Almacén', fieldname: 'desalm' },
    { caption: 'Cod. Ubi', fieldname: 'codubi' },
    { caption: 'Ubicación', fieldname: 'desubi' },
    { caption: 'Cod. Ven', fieldname: 'codven' },
    { caption: 'Vendedor', fieldname: 'desven' }
]