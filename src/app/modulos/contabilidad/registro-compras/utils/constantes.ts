import { LibrosContables } from "@contabilidad/mantener-asiento/utils/constantes"

export const SIRELIST = [
    {id: 'S', descri: '✔ Si'},
    {id: 'N', descri: '✔ No'}
]

export const REGIMENLIST = [
    {codigo:0, descri:'Normal'},
    {codigo:1, descri:'Retención'},
    {codigo:2, descri:'Detracción'},
    {codigo:3, descri:'Autodetracción'}
]

export enum TDOCUMENTOS {
    FACTURA = '01',
    RECIBO_HONORARIOS = '02',
    FACTURA_SEGUNDA_CATEGORIA = 'FS',
    NOTA_CREDITO = '07',
    NOTA_DEBITO = '08',
    COMPROBANTE_NO_DOMICILIADO = '91',
    CREDITO_NO_DOMICILIADO = '97',
    DEBITO_NO_DOMICILIADO = '98',
    RECIBOS_VARIOS = 'AB',
    SALIDAS_BANCO = 'AC'
}

const mapLabelImporte = {
    [TDOCUMENTOS.FACTURA_SEGUNDA_CATEGORIA]: 'Total comprobante',
    [TDOCUMENTOS.RECIBO_HONORARIOS]: 'Total honorarios'
}

export const LOGICA_RETENCION = [ TDOCUMENTOS.RECIBO_HONORARIOS, TDOCUMENTOS.FACTURA_SEGUNDA_CATEGORIA ]
export const LOGICA_DOCUMENTO_ORIGEN = [ TDOCUMENTOS.NOTA_CREDITO, TDOCUMENTOS.NOTA_DEBITO ]
export const LOGICA_SIN_SERIE = [ TDOCUMENTOS.COMPROBANTE_NO_DOMICILIADO, TDOCUMENTOS.CREDITO_NO_DOMICILIADO, TDOCUMENTOS.DEBITO_NO_DOMICILIADO, TDOCUMENTOS.RECIBOS_VARIOS, TDOCUMENTOS.SALIDAS_BANCO ]
export const INCLUYE_DETRACCION = [2,3]
export const LOGICA_HEREDA_ORDEN_COMPRA = [LibrosContables.REGISTRO_COMPRAS, LibrosContables.HONORARIOS_PROFESIONALES]

export function getLabelImporteRegCompras(tdocum: TDOCUMENTOS): string {
    return mapLabelImporte[tdocum] || 'Importe total'
}