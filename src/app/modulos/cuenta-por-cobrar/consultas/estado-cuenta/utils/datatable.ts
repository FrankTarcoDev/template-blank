import { TableData } from "ng-components-tsi"


export const datatableClienteDetalleCxC: TableData[] = [
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Tipdoc', fieldname: 'tipdoc' },
    { caption: 'Abrevi', fieldname: 'abrevi' },
    { caption: 'Comprobante', fieldname: 'comprobante' },
    { caption: 'Operación', fieldname: 'desoperac' },
    { caption: 'Protesto', fieldname: 'protes', tipo: 'check' },
    { caption: 'Referencia', fieldname: 'refere01' },
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'F. Vencimiento', fieldname: 'fvenci', tipo: 'fecha' },
    { caption: 'Mora', fieldname: 'mora' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Total Documento', fieldname: 'tdocumento', tipo: 'decimal' },
    { caption: 'Detrac.', fieldname: 'impdetrac', tipo: 'decimal' },
    { caption: 'Percep.', fieldname: 'tpercepcion', tipo: 'decimal' },
    { caption: 'Saldo Percep.', fieldname: 'saldopercep', tipo: 'decimal' },
    { caption: 'Saldo', fieldname: 'saldo', tipo: 'decimal' },
    { caption: 'Comentario', fieldname: 'presen' },
    { caption: 'Comentario cobranza', fieldname: 'obscta' },
    { caption: 'Motivo', fieldname: 'desmot' },
    { caption: 'Referencia 2', fieldname: 'refere02' }
]

export const datatableResumenCxC: TableData[] = [
    { caption: 'Tipo de comprobante', fieldname: 'desdoc' },
    { caption: 'Soles vencidos', fieldname: 'solven', tipo: 'decimal' },
    { caption: 'Soles por vencer', fieldname: 'solxven', tipo: 'decimal' },
    { caption: 'Total soles', fieldname: 'totsol', tipo: 'decimal' },
    { caption: 'Dólares vencidos', fieldname: 'dolven', tipo: 'decimal' },
    { caption: 'Dólares por vencer', fieldname: 'dolxven', tipo: 'decimal' },
    { caption: 'Total dólares', fieldname: 'totdol', tipo: 'decimal' },
]

export const datatableDetalleCxC: TableData[] = [
    { caption: 'Tipdoc', fieldname: 'abrevi' },
    { caption: 'Comprobante', fieldname: 'desdoc', swmobile: true },
    { caption: 'F. Operación', fieldname: 'femisi', tipo: 'fecha', swmobile: true },
    { caption: 'Moneda', fieldname: 'tipmon', swmobile: true },
    { caption: 'Total Documento', fieldname: 'tdocumento', tipo: 'decimal' },
    { caption: 'Amortización', fieldname: 'amorti', tipo: 'decimal', swmobile: true },
    { caption: 'Saldo', fieldname: 'saldocalc', tipo: 'decimal' },
    { caption: 'Planilla', fieldname: 'planilla', swmobile: true },
    { caption: 'Descripción', fieldname: 'descri' },
    { caption: 'Banco', fieldname: 'desban', swmobile: true },
    { caption: '#Banco', fieldname: 'codban' },
    { caption: 'Cpd.Canc', fieldname: 'tipcan' },
    { caption: 'Tipo de cancelación', fieldname: 'dtipcan' },
    { caption: 'Operación', fieldname: 'operac', swmobile: true },
    { caption: 'T. Cambio', fieldname: 'tipcam' }
]