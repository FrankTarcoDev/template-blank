import { TableData } from "ng-components-tsi";

export const dataTableAprobacionPagar: TableData[] = [
    { caption: 'Cuenta', fieldname: 'cuenta' },
    { caption: 'DH', fieldname: 'dh' },
    { caption: 'Cliente', fieldname: 'doc_codcli' },
    { caption: 'Razón Social', fieldname: 'doc_razonc' },
    { caption: '#Documento', fieldname: 'docume' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Amortización', fieldname: 'amorti', tipo: 'decimal' },
    { caption: 'Amortización MN', fieldname: 'impor01', tipo: 'decimal' },
    { caption: 'Amortización ME', fieldname: 'impor02', tipo: 'decimal' },
    { caption: 'F.Emisión', fieldname: 'doc_femisi', tipo: 'fecha' },
]

export const dataTableAprobacionOperaciones: TableData[] = [
    { caption: 'Cuenta', fieldname: 'cuenta' },
    { caption: 'Abono/Cargo', fieldname: 'dh' },
    { caption: 'Operación', fieldname: 'codban' },
    { caption: 'Desc. Operación', fieldname: 'desban' },
    { caption: 'Medio de pago', fieldname: 'tipdep' },
    { caption: 'Desc. Medio de pago', fieldname: 'desdep' },
    { caption: 'O.P', fieldname: 'op' },
    { caption: 'Depósito S/.', fieldname: 'impor01', tipo: 'decimal' },
    { caption: 'Depósito US$', fieldname: 'impor02', tipo: 'decimal' },
    { caption: 'T. cambio', fieldname: 'tipcam', tipo: 'decimal', decimales:3 },
    { caption: 'Situación', fieldname: 'situac' },
]

export const dataTableAprobacionAplicaciones: TableData[] = [
    { caption: 'Cuenta', fieldname: 'cuenta' },
    { caption: 'DH', fieldname: 'dh' },
    { caption: 'Razón Social', fieldname: 'doc_razonc' },
    { caption: 'CP', fieldname: 'abrevi' },
    { caption: '#Documento', fieldname: 'docume' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Importe Original', fieldname: 'doc_importe', tipo: 'decimal' },
    { caption: 'Saldo', fieldname: 'doc_saldo', tipo: 'decimal' },
    { caption: 'Amortización', fieldname: 'amorti', tipo: 'decimal' },
    { caption: 'Amortización MN', fieldname: 'impor01', tipo: 'decimal' },
    { caption: 'Amortización ME', fieldname: 'impor02', tipo: 'decimal' },
    { caption: 'T. cambio', fieldname: 'tipcam', tipo: 'decimal', decimales:3 },
    { caption: 'Referencia MN', fieldname: 'refere01' },
    { caption: 'Referencia ME', fieldname: 'refere02' },
    { caption: 'F.Emisión', fieldname: 'doc_femisi', tipo: 'fecha' },
    { caption: 'F.Vencimiento', fieldname: 'doc_fvenci', tipo: 'fecha' },
    { caption: 'T. Operación', fieldname: 'tope' },
    { caption: 'Nro. Operación', fieldname: 'numbco' },
    { caption: 'Tipo', fieldname: 'tipo' },
    { caption: 'Docu', fieldname: 'docu' },
]

export const dataTableAprobacionDocumentos: TableData[] = [
    { caption: 'Tip. Doc', fieldname: 'tipdocAbrevi' },
    { caption: 'DH', fieldname: 'dh' },
    { caption: 'Cliente', fieldname: 'codcli' },
    { caption: 'Razón Social', fieldname: 'doc_razonc' },
    { caption: 'O.P', fieldname: 'refere' },
    { caption: 'Referencia', fieldname: 'refere02' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Importe', fieldname: 'importe', tipo: 'decimal' },
]