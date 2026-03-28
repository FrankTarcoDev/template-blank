import { TableData } from "ng-components-tsi"

export const datatableTrazabilidad: TableData[] = [
    { caption: '', fieldname: '', tipo: 'radio-input', event: true },
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Serie', fieldname: 'series' },
    { caption: 'Número', fieldname: 'numdoc' },
    { caption: 'T. Documento', fieldname: 'destipdoc' },
    { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Situación', fieldname: 'dessit' },
    { caption: 'C. Cliente', fieldname: 'codcli' },
    { caption: 'Razón social', fieldname: 'razonc' },
    { caption: 'Razón social', fieldname: 'razonc' },
    { caption: 'C. Pago', fieldname: 'descpag' },
    { caption: 'Importe', fieldname: 'preven', tipo: 'decimal' }
]

export const datatableLogTransacciones: TableData[] = [
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Comprobante', fieldname: 'destipdoc' },
    { caption: 'Serie', fieldname: 'series' },
    { caption: 'Numero', fieldname: 'numdoc' },
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Hora', fieldname: 'hcreac' },
    { caption: 'Situación', fieldname: 'dessit' },
    { caption: 'Estado', fieldname: 'situacda', tipo: 'cell-render'},
    { caption: 'Código', fieldname: 'uactua' },
    { caption: 'Usuario', fieldname: 'nombres' },
    { caption: 'Importe', fieldname: 'preven', tipo: 'decimal' }
]

export const dataTableMaterialesDetalle: TableData[] = [
    { caption: 'Tip.Inv', fieldname: 'tipinv' },
    { caption: 'Cod.Artículo', fieldname: 'codart' },
    { caption: 'Descripción', fieldname: 'desart' },
    { caption: 'Almacén', fieldname: 'codalm' },
    { caption: 'Cod.Unid', fieldname: 'codund' },
    { caption: 'Largo', fieldname: 'largo' },
    { caption: 'Piezas', fieldname: 'piezas' },
    { caption: 'Cantidad', fieldname: 'cantid' }
]

export const dataTableDetallePercepcion: TableData[] = [
    { caption: 'Num. Int', fieldname: 'numintfac' },
    { caption: 'Tipo de documento', fieldname: 'desdoc' },
    { caption: 'Serie', fieldname: 'serie' },
    { caption: 'Número', fieldname: 'numero' },
    { caption: 'F. Documento', fieldname: 'fdocum', tipo: 'fecha' },
    { caption: '(%) Percepción', fieldname: 'porper', tipo: 'decimal' },
    { caption: 'F. Cancelación', fieldname: 'fcance', tipo: 'fecha' },
    { caption: 'T. Cambio', fieldname: 'tipcam', tipo: 'decimal' },
    { caption: 'Saldo', fieldname: 'saldo_percep', tipo: 'decimal' },
    { caption: 'Pago', fieldname: 'pago', tipo: 'decimal' },
    { caption: 'Pago (S/.)', fieldname: 'pago01', tipo: 'decimal' },
    { caption: 'Pago (US$)', fieldname: 'pago02', tipo: 'decimal' },
    { caption: 'Percepción', fieldname: 'percepcion', tipo: 'decimal' },
    { caption: 'Percepción (S/.)', fieldname: 'percepcion01', tipo: 'decimal' },
    { caption: 'Percepción (US$)', fieldname: 'percepcion02', tipo: 'decimal' }
]