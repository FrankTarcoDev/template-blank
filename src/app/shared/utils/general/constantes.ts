export const MAX_LENGTH_REGISTROS_EXCEL = 10000

export enum TIPO_DOCUMENTO {
    FACTURA = 1,
    BOLETA = 3,
    NOTA_CREDITO = 7,
    NOTA_DEBITO = 8,
    RETENCION = 20,
    COMPROBANTE_PERCEPCION = 41,
    COTIZACION = 100,
    ORDEN_PEDIDO = 101,
    GUIA_REMISION = 102,
    GUIA_INTERNA = 103,
    ORDEN_PRODUCCION = 104,
    ORDEN_COMPRA = 105,
    GUIA_RECEPCION = 108,
    TOMA_INVENTARIO = 111,
    GUIA_INTERNA_PRODUCCION = 113,
    DOC_IMPORTACION = 115,
    GUIA_DESPACHO = 117,
    GUIA_INTERNA_SERVICIOS = 122,
    REQ_COMPRA = 125,
    REQ_COMPRA_IMPORTACION = 126,
    ORDEN_COMPRA_IMPORTACION = 127,
    CONTRATO = 131,
    REQ_RENDICION = 135,
    PEDIDO_MATERIALES = 128,
    ORDEN_DEVOLUCION = 201,
    DOC_ORIGEN = 999
}

export const TIPO_DOCUMENTO_DESCRIPCION: Record<number, string> = {
    1: "Factura",
    3: "Boleta",
    7: "Nota de crédito",
    8: "Nota de débito",
    20: "Comprobante de retención",
    41: "Comprobante de percepción",
    100: "Cotización",
    101: "Orden de pedido",
    102: "Guía de remisión",
    103: "Guía interna",
    104: "Orden de producción",
    105: "Orden de compra",
    108: "Guía de recepción",
    111: "Toma de inventario",
    113: "Guía interna de producción",
    115: "Documento de importación",
    117: "Guía de despacho",
    122: "Guía interna de servicios",
    125: "Requerimiento de compra",
    126: "Requerimiento de compra de importación",
    127: "Orden de compra de importación",
    131: "Contrato",
    135: "Requerimiento de rendición",
    128: "Pedido de materiales",
    201: "Orden de devolución",
    999: "Documento de origen"
}

export enum PRINT_FORMAT {
    A4 = 'A4',
    A4DESC = 'A4DESC',
    TICKET = 'TICKET',
    A4ADIC = 'A4ADIC',
    A4COLOR = 'A4COLOR',
    MATERIALS = 'MATERIALS',
    A4ADDITIONAL = 'A4ADDITIONAL'
}

export interface PrintMenuOptions {
    text: string
    icon: string
    tipo: PRINT_FORMAT
}