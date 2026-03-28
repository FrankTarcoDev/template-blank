import { TableData } from "ng-components-tsi"

export const datatableCxP: TableData[] = [
    { caption: 'T.D.', fieldname: 'abrevi', swmobile: true },
    { caption: 'Serie', fieldname: 'serie', swmobile: true },
    { caption: 'Número', fieldname: 'numero', swmobile: true },
    { caption: 'Referencia 1', fieldname: 'refere01', swmobile: true },
    { caption: 'Referencia 2', fieldname: 'refere02', swmobile: true },
    { caption: 'Moneda', fieldname: 'tipmon', swmobile: true },
    { caption: 'Imp. Original', fieldname: 'importe', tipo: 'decimal', swmobile: true },
    { caption: 'Saldo', fieldname: 'saldo', tipo: 'decimal', swmobile: true },
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha', swmobile: true },
    { caption: 'F. Vencimiento', fieldname: 'fvenci', tipo: 'fecha', swmobile: true },
    { caption: 'Concepto', fieldname: 'concep', position: 'center', swmobile: true }
]

export const datatableConsultaPendientesCxPM: TableData[] = [
    { caption: 'T.D.', fieldname: 'tipdoc', swmobile: true },
    { caption: 'Serie', fieldname: 'serie', swmobile: true },
    { caption: 'Número', fieldname: 'numero', swmobile: true },
    { caption: 'Motivo', fieldname: 'desmot', swmobile: true },
    { caption: 'Razon social', fieldname: 'razonc', swmobile: true },
    { caption: 'Concepto', fieldname: 'concep', swmobile: true },
    { caption: 'Moneda', fieldname: 'tipmon', swmobile: true },
    { caption: 'Imp. Original', fieldname: 'importe', tipo: 'decimal', swmobile: true },
    { caption: 'Saldo', fieldname: 'saldo', tipo: 'decimal', swmobile: true },
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha', swmobile: true },
    { caption: 'F. Vencimiento', fieldname: 'fvenci', tipo: 'fecha', swmobile: true },
    { caption: 'Dias Mor.', fieldname: 'diasmora', swmobile: true },
    { caption: 'Referencia 1', fieldname: 'refere01', swmobile: true }
]

export const datatableLote: TableData[] = [
    { caption: '', fieldname: '', tipo: 'radio-input', event: true },
    { caption: 'Periodo', fieldname: 'periodo', swmobile: true },
    { caption: 'Mes', fieldname: 'desmes', swmobile: true },
    { caption: 'Estado', fieldname: 'desestado', swmobile: true },
    { caption: 'Lote', fieldname: 'numdoc', swmobile: true },
    { caption: 'F. Envío', fieldname: 'fenvio', tipo: 'fecha', swmobile: true }
]

export const datatableCxC: TableData[] = [
    { caption: 'T.D.', fieldname: 'abrevi', swmobile: true },
    { caption: 'Serie', fieldname: 'serie', swmobile: true },
    { caption: 'Número', fieldname: 'numero', swmobile: true },
    { caption: 'Moneda', fieldname: 'tipmon', swmobile: true },
    { caption: 'Imp. Original', fieldname: 'importe', swmobile: true },
    { caption: 'Saldo', fieldname: 'saldo', swmobile: true },
    { caption: 'F. Emisión', fieldname: 'femisi', swmobile: true },
    { caption: 'F. Vencimiento', fieldname: 'fvenci', swmobile: true }
]

export const datatableOperacion: TableData[] = [
    { caption: 'Abrevi.', fieldname: 'ABREVI', swmobile: true },
    { caption: 'Código', fieldname: 'CODIGO', swmobile: true },
    { caption: 'Cuenta', fieldname: 'CUENTA', swmobile: true },
    { caption: 'Serie', fieldname: 'SERIE', swmobile: true },
    { caption: 'Número', fieldname: 'NUMERO', swmobile: true },
    { caption: 'Fecha', fieldname: 'FECHA', swmobile: true },
    { caption: 'D/H', fieldname: 'DH', swmobile: true },
    { caption: 'Saldo MN', fieldname: 'SALDOMN', swmobile: true },
    { caption: 'Saldo ME', fieldname: 'SALDOME', swmobile: true },
    { caption: 'Moneda', fieldname: 'MONEDA', swmobile: true },
    { caption: 'Nombre', fieldname: 'NOMBRE', swmobile: true },
    { caption: 'Razon', fieldname: 'RAZON', swmobile: true }
]

export const datatableAplicacion: TableData[] = [
    { caption: 'T.D.', fieldname: 'abrevi', swmobile: true },
    { caption: 'Serie', fieldname: 'serie', swmobile: true },
    { caption: 'Número', fieldname: 'numero', swmobile: true },
    { caption: 'Moneda', fieldname: 'tipmon', swmobile: true },
    { caption: 'Imp. Original', fieldname: 'importe', swmobile: true },
    { caption: 'Saldo', fieldname: 'saldo', swmobile: true },
    { caption: 'F. Emisión', fieldname: 'femisi', swmobile: true },
    { caption: 'F. Vencimiento', fieldname: 'fvenci', swmobile: true }
]