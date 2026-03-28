import { TableData } from "ng-components-tsi"

export const datatableConsultaPendientesCxC: TableData[] = [
    { caption: 'T.D.', fieldname: 'abrevi' },
    { caption: 'Serie', fieldname: 'serie' },
    { caption: 'Número', fieldname: 'numero' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Imp. Original', fieldname: 'importe', tipo:'decimal' },
    { caption: 'Saldo', fieldname: 'saldo', tipo:'decimal' },
    { caption: 'F. Emisión', fieldname: 'femisi',tipo:'fecha' },
    { caption: 'F. Vencimiento', fieldname: 'femisi',tipo:'fecha' },
    { caption: 'Operacion', fieldname: 'desoperac' },
    { caption: 'Banco', fieldname: 'desban' }
]

export const datatableConsultaPendientesCxP: TableData[] = [
    { caption: 'T.D.', fieldname: 'abrevi' },
    { caption: 'Serie', fieldname: 'serie' },
    { caption: 'Número', fieldname: 'numero' },
    { caption: 'Referencia 1', fieldname: 'refere01' },
    { caption: 'Referencia 2', fieldname: 'refere02' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Imp. Original', fieldname: 'importe', tipo:'decimal' },
    { caption: 'Saldo', fieldname: 'saldo', tipo:'decimal' },
    { caption: 'F. Emisión', fieldname: 'femisi',tipo:'fecha' },
    { caption: 'F. Vencimiento', fieldname: 'femisi',tipo:'fecha' },
    { caption: 'Concepto', fieldname: 'concep' }
]
export const datatableConsultaRapidaCxC: TableData[] = [
    { caption: 'T.D.', fieldname: 'tipdoc' },
    { caption: 'Serie', fieldname: 'serie' },
    { caption: 'Número', fieldname: 'numero' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Imp. Original', fieldname: 'importe', tipo:'decimal' },
    { caption: 'Saldo', fieldname: 'saldo', tipo:'decimal' },
    { caption: 'F. Emisión', fieldname: 'femisi',tipo:'fecha' },
    { caption: 'F. Vencimiento', fieldname: 'femisi',tipo:'fecha' }
]
export const datatableConsultaRapidaNuevoBanco: TableData[] = [
    { caption: 'T.D.', fieldname: 'abrevi' },
    { caption: 'Serie', fieldname: 'serie' },
    { caption: 'Número', fieldname: 'numero' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Imp. Original', fieldname: 'importe', tipo:'decimal' },
    { caption: 'Imp. Detracción', fieldname: 'impdetrac', tipo:'decimal' },
    { caption: 'Saldo', fieldname: 'saldo', tipo:'decimal' },
    { caption: 'F. Emisión', fieldname: 'femisi',tipo:'fecha' },
    { caption: 'F. Vencimiento', fieldname: 'femisi',tipo:'fecha' },
    { caption: 'Operacion', fieldname: 'desoperac' },
    { caption: 'Banco', fieldname: 'desban' }
]
export const datatableConsultaRenovacion= [
    { caption: '', tipo: 'radio-input', visible: true, width: 20, event: true},
    { caption: 'T.D.', fieldname: 'abrevi' },
    { caption: 'Serie', fieldname: 'serie' },
    { caption: 'Número', fieldname: 'numero' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Imp. Original', fieldname: 'importe', tipo:'decimal' },
    { caption: 'Saldo', fieldname: 'saldo', tipo:'decimal' },
    { caption: 'F. Emisión', fieldname: 'femisi',tipo:'fecha' },
    { caption: 'F. Vencimiento', fieldname: 'femisi',tipo:'fecha' }
]