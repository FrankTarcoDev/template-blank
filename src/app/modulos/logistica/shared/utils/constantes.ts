export enum keyLogistica {
    REQ_COMPRA = 'requerimiento-compra',
    ORDEN_COMPRA = 'orden-compra',
    GUIA_INTERNA = 'guia-interna',
    GUIA_INTERNA_OC = 'guia-interna-oc',
    GUIA_INTERNA_INGRESO_CANJE = 'guia-interna-ingreso-canje',
    GUIA_INTERNA_DEVOLUCION = 'guia-interna-devolucion',
    GUIA_DESPACHO = 'guia-despacho',
    GUIA_DESPACHO_OP = 'guia-despacho-op',
    GUIA_INTERNA_SERVICIOS = 'guia-interna-servicios',
    GUIA_REMISION_INGRESO = 'guia-remision-ingreso',
    INVENTARIO_APERTURA = 'inventario-apertura',
    INVENTARIO_MENSUAL = 'inventario-mensual'
}

export const mapTipoDocumentoLogistica = {
    [keyLogistica.REQ_COMPRA]: 125,
    [keyLogistica.ORDEN_COMPRA]: 105,
    [keyLogistica.GUIA_INTERNA]: 103,
    [keyLogistica.GUIA_INTERNA_OC]: 103,
    [keyLogistica.GUIA_INTERNA_INGRESO_CANJE]: 103,
    [keyLogistica.GUIA_INTERNA_DEVOLUCION]: 103,
    [keyLogistica.GUIA_INTERNA_SERVICIOS]: 122,
    [keyLogistica.GUIA_DESPACHO]: 117,
    [keyLogistica.GUIA_DESPACHO_OP]: 117,
    [keyLogistica.INVENTARIO_APERTURA]: 111,
    [keyLogistica.INVENTARIO_MENSUAL]: 111
}

export const mapTitleLogistica = {
    [keyLogistica.REQ_COMPRA]: 'Consulta de requerimiento de compra',
    [keyLogistica.ORDEN_COMPRA]: 'Consulta de orden de compra',
    [keyLogistica.GUIA_INTERNA]: 'Consulta de guía interna',
    [keyLogistica.GUIA_DESPACHO]: 'Consulta de guía despacho',
    [keyLogistica.GUIA_INTERNA_SERVICIOS]: 'Consulta de guía interna por servicios',
    [keyLogistica.GUIA_REMISION_INGRESO]: 'Consulta de guía de remisión ingreso',
    [keyLogistica.INVENTARIO_APERTURA]: 'Consulta de toma de inventario apertura',
    [keyLogistica.INVENTARIO_MENSUAL]: 'Consulta de toma de inventario mensual'
}

export const mapTitleTableLogistica = {
    [keyLogistica.REQ_COMPRA]: 'Requerimiento de compra',
    [keyLogistica.ORDEN_COMPRA]: 'Orden de compra',
    [keyLogistica.GUIA_INTERNA]: 'Guía interna',
    [keyLogistica.GUIA_DESPACHO]: 'Guía despacho',
    [keyLogistica.GUIA_INTERNA_SERVICIOS]: 'Guía interna por servicios',
    [keyLogistica.GUIA_REMISION_INGRESO]: 'Guía de remisión de ingreso',
    [keyLogistica.INVENTARIO_APERTURA]: 'Toma de inventario apertura',
    [keyLogistica.INVENTARIO_MENSUAL]: 'Toma de inventario mensual'
}