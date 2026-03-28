import { dataTableClaseArticulo, dataTableClasesAlternativas, dataTableClasesArticulo, dataTableEAN, dataTableEspecificaciones, dataTableListaPrecios, dataTableStock } from "./datatable";

export enum DETALLE_ARTICULO {
    CLASES = 'clases',
    ESPECIFICACION = 'especificacion',
    CLASE_ALTERNATIVA = 'clase-alternativa',
    LISTA_PRECIOS = 'lista-precios',
    DETRACCION = 'detraccion',
    GLOSA = 'glosa',
    EAN = 'ean',
    CLASES_GLOBALES = 'clases-globales',
    STOCK = 'stock'
}

export enum PETICION_DOCUMENTO {
    COTIZACION = 100,
    VENTA = 1,
    COMPRA = 2,
    PRECIO_PROVEEDOR = 3,
    COMPROMETIDO = 4,
    DISPONIBLE = 5,
    POR_RECIBIR = 6
}

export const mapTableHeaderArticulo = {
    [DETALLE_ARTICULO.CLASES]: dataTableClaseArticulo,
    [DETALLE_ARTICULO.ESPECIFICACION]: dataTableEspecificaciones,
    [DETALLE_ARTICULO.CLASE_ALTERNATIVA]: dataTableClasesAlternativas,
    [DETALLE_ARTICULO.LISTA_PRECIOS]: dataTableListaPrecios,
    [DETALLE_ARTICULO.EAN]: dataTableEAN,
    [DETALLE_ARTICULO.CLASES_GLOBALES]: dataTableClasesArticulo,
    [DETALLE_ARTICULO.STOCK]: dataTableStock
}