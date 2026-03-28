import { TableData } from "ng-components-tsi"

export const datatableDocumentosPendientes: TableData[] = [
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Cod. Cliente', fieldname: 'codcli' },
    { caption: 'Cliente', fieldname: 'razonc' },
    { caption: 'Tipdoc', fieldname: 'desdoc' },
    { caption: 'Documento', fieldname: 'docume' },
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'F. Vencimiento', fieldname: 'fvenci', tipo: 'fecha' },
    { caption: 'F. Cancelación', fieldname: 'fcance', tipo: 'fecha' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Importe', fieldname: 'importe', tipo: 'decimal' },
    { caption: 'Importe Detracción', fieldname: 'impdetrac', tipo: 'decimal' },
    { caption: 'Saldo', fieldname: 'saldo', tipo: 'decimal' },
    { caption: 'Operación', fieldname: 'operac_des' },
    { caption: 'Banco', fieldname: 'desban' },
    { caption: 'N° Único', fieldname: 'numbco' },
    { caption: 'Tercero', fieldname: 'tercero' },
    { caption: 'Protesto', fieldname: 'protesto_des' },
    { caption: 'Aceptante', fieldname: 'razonc_acep' }
]

export const datatableHistorialSeguimiento: TableData[] = [
    { caption: 'Ubicación', fieldname: 'desubi' },
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'F. Vencimiento', fieldname: 'fvenci', tipo: 'fecha' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Importe', fieldname: 'importe', tipo: 'decimal' },
    { caption: 'Observación', fieldname: 'observ' },
    { caption: 'F. Creac', fieldname: 'fcreac', tipo: 'fecha' },
    { caption: 'U.Creac', fieldname: 'nomucreac' },
    { caption: 'H.Creac', fieldname: 'hcreac' }
]