import { ARCHIVOS_TYPE } from "./constantes-mantenimientos"

export enum keyArchivos {
    TIPO_CAMBIO = 'tipo-cambio',
    MANTENIMIENTO_ARTICULOS = 'mantenimiento-articulos',
    CONSULTA_ARTICULOS = 'consulta-articulos',
    CLASES_ARTICULOS = 'clases-articulos',
    LISTA_PRECIOS_CLIENTES = 'lista-precios-clientes',
    LISTA_PRECIOS_PROVEEDORES = 'lista-precios-proveedores',
    ARTICULOS_ISC = 'articulos-isc',
    ARTICULOS_EXONERADOS = 'articulos-exonerados',
    KANBAN = 'kanban',
    CLONAR_MERCADERIA = 'clonar-mercaderia',
    MANTENIMIENTO_PROOVEDORES = 'mantenimiento-proveedores',
    CONSULTA_PROOVEDORES = 'consulta-proveedores',
    MANTENIMIENTO_CLIENTES = 'mantenimiento-clientes',
    CONSULTA_CLIENTES = 'consulta-clientes',
    CLASES_CLIENTES = 'clases-clientes',
    TRANSPORTISTA = 'transportista',
    MANTENIMIENTO_PLAN_CUENTAS = 'mantenimiento-plan-cuentas',
}

export const mapTitleArchivos = {
    [keyArchivos.TIPO_CAMBIO]: 'Mantenimiento de tipo de cambio',
    [keyArchivos.MANTENIMIENTO_ARTICULOS]: 'Mantenimiento de artículos',
    [keyArchivos.CONSULTA_ARTICULOS]: 'Consulta de artículos',
    [keyArchivos.CLASES_ARTICULOS]: 'Consulta de clases',
    [keyArchivos.LISTA_PRECIOS_CLIENTES]: 'Lista de precios de clientes',
    [keyArchivos.LISTA_PRECIOS_PROVEEDORES]: 'Lista de precios de proveedores',
    [keyArchivos.ARTICULOS_ISC]: 'Artículos con ISC',
    [keyArchivos.ARTICULOS_EXONERADOS]: 'Artículos exonerados',
    [keyArchivos.KANBAN]: 'Mantenimiento de kanban',
    [keyArchivos.CLONAR_MERCADERIA]: 'Clonar mercadería',
    [keyArchivos.MANTENIMIENTO_PROOVEDORES]: 'Mantenimiento de proveedores',
    [keyArchivos.CONSULTA_PROOVEDORES]: 'Consulta de proveedores',
    [keyArchivos.MANTENIMIENTO_CLIENTES]: 'Mantenimiento de clientes',
    [keyArchivos.CONSULTA_CLIENTES]: 'Consulta de clientes',
    [keyArchivos.CLASES_CLIENTES]: 'Consulta de clases',
    [keyArchivos.TRANSPORTISTA]: 'Mantenimiento de transportista'
}

export const mapTitleTableArchivos = {
    [keyArchivos.TIPO_CAMBIO]: 'Tipo de cambio',
    [keyArchivos.MANTENIMIENTO_ARTICULOS]: 'Artículo',
    [keyArchivos.CONSULTA_ARTICULOS]: 'Artículo',
    [keyArchivos.CLASES_ARTICULOS]: 'Clase',
    [keyArchivos.LISTA_PRECIOS_CLIENTES]: 'Artículo',
    [keyArchivos.LISTA_PRECIOS_PROVEEDORES]: 'Artículo',
    [keyArchivos.ARTICULOS_ISC]: 'Artículo',
    [keyArchivos.ARTICULOS_EXONERADOS]: 'Artículo',
    [keyArchivos.KANBAN]: 'kanban',
    [keyArchivos.CLONAR_MERCADERIA]: 'Clase',
    [keyArchivos.MANTENIMIENTO_PROOVEDORES]: 'Proveedor',
    [keyArchivos.CONSULTA_PROOVEDORES]: 'Proveedor',
    [keyArchivos.MANTENIMIENTO_CLIENTES]: 'Cliente',
    [keyArchivos.CONSULTA_CLIENTES]: 'Cliente',
    [keyArchivos.CLASES_CLIENTES]: 'Clase',
    [keyArchivos.TRANSPORTISTA]: 'Transportista'
}

export const keyMapClases = {
    [ARCHIVOS_TYPE.CLIENTE]: { item: 'codigo', clase: 'codigo', descri: 'descri' },
    [ARCHIVOS_TYPE.PROVEEDOR]: { item: 'codigo', clase: 'codigo', descri: 'descri' },
    [ARCHIVOS_TYPE.ARTICULO]: { item: 'codigo', clase: 'codigo', descri: 'descri' },
    [ARCHIVOS_TYPE.SUBCENTRO]: { item: 'clase', clase: 'clase', descri: 'descri' },
    [ARCHIVOS_TYPE.CONTACTOS]: { item: 'codigo', clase: 'codigo', descri: 'descri' },
    [ARCHIVOS_TYPE.DIRECCION_ENVIO]: { item: 'codigo', clase: 'codigo', descri: 'descri' }
}

export const keyObligaClases = {
    [ARCHIVOS_TYPE.CLIENTE]: 1,
    [ARCHIVOS_TYPE.PROVEEDOR]: 1,
    [ARCHIVOS_TYPE.ARTICULO]: 9
}

export const IDENTIDADES = {
    'RUC': '06'
}

export const CLOSE_ALERT_MESSAGE = ``