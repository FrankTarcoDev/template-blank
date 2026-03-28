import { TableData } from "ng-components-tsi";

export const datatableComprobantePercepcion: TableData[] = [
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Situación', fieldname: 'situacDesc', swmobile: true },
    { caption: 'Nro Adj', fieldname: 'countadj' },
    { caption: 'Estado F.E', fieldname: 'estadofe' },
    { caption: 'Serie', fieldname: 'series', swmobile: true },
    { caption: 'Número', fieldname: 'numdoc', swmobile: true },
    { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Cliente', fieldname: 'codcli' },
    { caption: 'Razón Social', fieldname: 'razonc', swmobile: true },
    { caption: 'Moneda', fieldname: 'tipmon', swmobile: true },
    { caption: 'Venta Afecto', fieldname: 'monafe', tipo: 'decimal', swmobile: true }
]

export const datatableDetalleComprobantePercepcion: TableData[] = [
    { caption: 'Item', fieldname: 'numite', visible: true },
    { caption: 'Num. Int', fieldname: 'numintfac', visible: true },
    { caption: 'Tipo de documento', fieldname: 'desdoc', visible: true },
    { caption: 'Serie', fieldname: 'serie', visible: true },
    { caption: 'Número', fieldname: 'numero', visible: true },
    { caption: 'F.Documento', fieldname: 'fdocum', tipo: 'fecha', visible: true },
    { caption: '(%) Percepción', fieldname: 'porper', tipo: 'decimal', visible: true },
    { caption: 'F.Cancelación', fieldname: 'fcance', tipo: 'fecha', visible: true },
    { caption: 'T. Cambio', fieldname: 'tipcam', tipo: 'decimal', visible: true },
    { caption: 'Saldo', fieldname: 'saldo_percep', tipo: 'decimal', visible: true },
    { caption: 'Pago', fieldname: 'pago', tipo: 'decimal', visible: true },
    { caption: 'Pago (S/.)', fieldname: 'pago01', tipo: 'decimal', visible: true },
    { caption: 'Pago (US$)', fieldname: 'pago02', tipo: 'decimal', visible: true },
    { caption: 'Percepción', fieldname: 'percepcion', tipo: 'decimal', visible: true },
    { caption: 'Percepción (S/.)', fieldname: 'percepcion01', tipo: 'decimal', visible: true },
    { caption: 'Percepción (US$)', fieldname: 'percepcion02', tipo: 'decimal', visible: true }
]

export const datatableComprobantePercepcionMasivo: TableData[] = [
    { caption: 'Serie', fieldname: 'series' },
    { caption: 'Número', fieldname: 'numdoc' },
    { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Importe', fieldname: 'totalafectoapercepcion', tipo: 'decimal' },
    { caption: '(%) Percepción', fieldname: 'porpercep' },
    { caption: 'Total percepción', fieldname: 'totalpercepcion' },
    { caption: 'Saldo percepción', fieldname: 'saldopercepcion' },
    { caption: 'Saldo afecto a percepción', fieldname: 'saldoafectoapercepcion' },
    { caption: 'Referencia', fieldname: 'numped' }
]