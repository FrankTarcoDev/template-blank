import { ItemGenerico } from "shared-tsi"

export const tipoStockList: ItemGenerico[] = [
    { codigo: 0, descri: 'Stock diferente a cero' },
    { codigo: 1, descri: 'Stock positivo' },
    { codigo: 2, descri: 'Stock negativo' },
    { codigo: -1, descri: 'Todos' }
]

export const tipoOrdenList: ItemGenerico[] = [
    { codigo: 0, descri: 'Código' },
    { codigo: 1, descri: 'Descripción' }
]

export const clasesList = [
    { codigo: 'S', descri: 'Con clase' },
    { codigo: 'N', descri: 'Sin clase' }
]

export const tipoListadoList = [
    { codigo: true, descri: 'Resumido' },
    { codigo: false, descri: 'Detallado' }
]

export const tipoReporteList: ItemGenerico[] = [
    { codigo: 0, descri: 'Todos' },
    { codigo: 1, descri: 'Pendientes' },
    { codigo: 2, descri: 'Completados' }
]

export const tipoAgrupacionList: ItemGenerico[] = [
    { codigo: 1, descri: 'Tipo de documento' },
    { codigo: 2, descri: 'Familia y línea' },
    { codigo: 3, descri: 'Almacén' },
    { codigo: 4, descri: 'Documento' },
    { codigo: 5, descri: 'Artículo' }
]

export const tipoMotivoList: ItemGenerico[] = [
    { codigo: 'I', descri: 'Ingreso' },
    { codigo: 'S', descri: 'Salida' }
]

export const costosList: ItemGenerico[] = [
    { codigo: -1, descri: 'Todos' },
    { codigo: 1, descri: 'Sin costo' },
    { codigo: 2, descri: 'Con costo' }
]

export enum keyReportesLogistica {
    STOCK_MENSUAL_FAMILIA = 'stock-mensual-familia',
    STOCK_MENSUAL_FAMILIA_COSTOS = 'stock-mensual-familia-costos',
    KARDEX_VALORIZADO = 'kardex-valorizado',
    VALORIZACION_INVENTARIO_KARDEX = 'valorizacion-inventario-kardex',
    INGRESOS_SALIDAS_MOTIVO = 'ingresos-salidas-motivo',
    GUIAS_REMISION_CANJEADAS = 'guias-remision-canjeadas',
    ETIQUETAS_ACTIVAS_CLASES = 'etiquetas-activas-clases',
    RESUMEN_INGRESOS_SALIDAS_MOTIVO = 'resumen-ingresos-salidas-motivo',
    RESUMEN_STOCK_VALORIZADO_ALMACEN = 'resumen-stock-valorizado-almacen',
    KARDEX_UNIDADES_FISICAS = 'kardex-unidades-fisicas',
    GUIA_TRANSITO = 'guia-transito'
}