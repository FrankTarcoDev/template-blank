import { ConfigRoutes } from '../../shared/models/general/utils.interface';

interface AccesosLogistica {
    REQ_COMPRA: ConfigRoutes
    REQ_COMPRA_REGISTRO: ConfigRoutes
    ORDEN_COMPRA: ConfigRoutes
    ORDEN_COMPRA_REGISTRO: ConfigRoutes
    GUIA_INTERNA: ConfigRoutes
    GUIA_INTERNA_REGISTRO: ConfigRoutes
    GUIA_INTERNA_OC_REGISTRO: ConfigRoutes
    GUIA_INTERNA_INGRESO_CANJE_REGISTRO: ConfigRoutes
    GUIA_INTERNA_DEVOLUCION_REGISTRO: ConfigRoutes
    GUIA_DESPACHO: ConfigRoutes
    GUIA_DESPACHO_REGISTRO: ConfigRoutes
    GUIA_DESPACHO_OP_REGISTRO: ConfigRoutes
    GUIA_INTERNA_SERVICIOS: ConfigRoutes
    GUIA_INTERNA_SERVICIOS_REGISTRO: ConfigRoutes
    GUIA_REMISION_INGRESO: ConfigRoutes
    TOMA_INVENTARIO: ConfigRoutes
    INVENTARIO_APERTURA: ConfigRoutes
    INVENTARIO_MENSUAL: ConfigRoutes
    INVENTARIO_APERTURA_REGISTRO: ConfigRoutes
    INVENTARIO_MENSUAL_REGISTRO: ConfigRoutes
    GUIA_REMISION_INGRESO_REGISTRO: ConfigRoutes
    REPORTES: ConfigRoutes
    REPORTE_STOCK_MENSUAL_FAMILIA: ConfigRoutes
    REPORTE_STOCK_MENSUAL_FAMILIA_COSTOS: ConfigRoutes
    REPORTE_KARDEX_VALORIZADO: ConfigRoutes
    REPORTE_VALORIZACION_INVENTARIO_KARDEX: ConfigRoutes
    REPORTE_INGRESOS_SALIDAS_MOTIVO: ConfigRoutes
    REPORTE_GUIAS_REMISION_CANJEADAS: ConfigRoutes
    REPORTE_ETIQUETAS_ACTIVAS_CLASES: ConfigRoutes
    REPORTE_RESUMEN_INGRESOS_SALIDAS_MOTIVO: ConfigRoutes
    REPORTE_RESUMEN_STOCK_VALORIZADO_ALMACEN: ConfigRoutes
    REPORTE_KARDEX_UNIDADES_FISICAS: ConfigRoutes
    REPORTE_GUIA_TRANSITO: ConfigRoutes
    SOPORTE: ConfigRoutes
    PROCESOS: ConfigRoutes
    PROCESO_CALCULO_COSTO_PROMEDIO: ConfigRoutes
    PROCESO_ACTUALIZA_COSTO_VENTAS: ConfigRoutes
    PROCESO_AJUSTA_COSTOS_KARDEX: ConfigRoutes
    PROCESO_CAMBIA_FECHA_GUIA_KARDEX: ConfigRoutes
    PROCESO_CALCULO_COSTO_REPOSICION: ConfigRoutes
    PROCESO_REPROCESA_SALDO_ETIQUETAS: ConfigRoutes
    ACTUALIZACION_MANUAL_COSTOS: ConfigRoutes
}

interface ModuloLogistica {
    ID: number
    ACCESOS: AccesosLogistica
}

const pathModulo = '/logistica/'

export const MODULO_LOGISTICA: ModuloLogistica = {
    ID: 5,
    ACCESOS: {
        REQ_COMPRA: {
            TITLE: 'Req. de compra',
            ACCESS: 220,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de requerimiento de compra',
            ROUTE: 'requerimiento-compra'
        },
        REQ_COMPRA_REGISTRO: {
            TITLE: 'Registro de requerimiento de compra',
            ACCESS: 220,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de requerimiento de compra',
            ROUTE: 'requerimiento-compra/nuevo'
        },
        ORDEN_COMPRA: {
            TITLE: 'Orden de compra',
            ACCESS: 201,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de orden de compra',
            ROUTE: 'orden-compra'
        },
        ORDEN_COMPRA_REGISTRO: {
            TITLE: 'Registro de orden de compra',
            ACCESS: 201,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de orden de compra',
            ROUTE: 'orden-compra/nuevo'
        },
        GUIA_INTERNA: {
            TITLE: 'Guía interna',
            ACCESS: 303,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de guía interna',
            ROUTE: 'guia-interna'
        },
        GUIA_INTERNA_REGISTRO: {
            TITLE: 'Registro de guía interna',
            ACCESS: 303,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de guía interna',
            ROUTE: 'guia-interna/nuevo'
        },
        GUIA_INTERNA_OC_REGISTRO: {
            TITLE: 'Registro de guía interna con OC',
            ACCESS: 303,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de guía interna con OC',
            ROUTE: 'guia-interna-oc/nuevo'
        },
        GUIA_INTERNA_INGRESO_CANJE_REGISTRO: {
            TITLE: 'Registro de guía interna con ingreso por canje',
            ACCESS: 303,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de guía interna con ingreso por canje',
            ROUTE: 'guia-interna-ingreso-canje/nuevo'
        },
        GUIA_INTERNA_DEVOLUCION_REGISTRO: {
            TITLE: 'Registro de guía interna por devolución',
            ACCESS: 303,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de guía interna por devolución',
            ROUTE: 'guia-interna-devolucion/nuevo'
        },
        GUIA_DESPACHO: {
            TITLE: 'Guía despacho',
            ACCESS: 314,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de guía despacho',
            ROUTE: 'guia-despacho'
        },
        GUIA_DESPACHO_REGISTRO: {
            TITLE: 'Registro de guía despacho',
            ACCESS: 303,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de guía despacho',
            ROUTE: 'guia-despacho/nuevo'
        },
        GUIA_DESPACHO_OP_REGISTRO: {
            TITLE: 'Registro de guía despacho con OP',
            ACCESS: 303,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de guía despacho con OP',
            ROUTE: 'guia-despacho-op/nuevo'
        },
        GUIA_INTERNA_SERVICIOS: {
            TITLE: 'Guía interna por servicios',
            ACCESS: 233,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de guía interna de servicios',
            ROUTE: 'guia-interna-servicios'
        },
        GUIA_INTERNA_SERVICIOS_REGISTRO: {
            TITLE: 'Registro de guía interna por servicios',
            ACCESS: 303,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de guía interna por servicios',
            ROUTE: 'guia-interna-servicios/nuevo'
        },
        GUIA_REMISION_INGRESO: {
            TITLE: 'Guía de remisión de ingreso',
            ACCESS: 303,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de guía remisión de ingreso',
            ROUTE: 'guia-remision-ingreso'
        },
        GUIA_REMISION_INGRESO_REGISTRO: {
            TITLE: 'Registro de guía de remisión de ingreso',
            ACCESS: 303,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de guía remisión de ingreso',
            ROUTE: 'guia-remision-ingreso/nuevo'
        },

        TOMA_INVENTARIO: {
            TITLE: 'Toma de inventario',
            ACCESS: 303
        },
        INVENTARIO_APERTURA: {
            TITLE: 'Inventario de apertura',
            ACCESS: 530311,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta toma de inventario apertura',
            ROUTE: 'toma-inventario/inventario-apertura'
        },
        INVENTARIO_APERTURA_REGISTRO: {
            TITLE: 'Registro de inventario de apertura',
            ACCESS: 530311,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de inventario de apertura',
            ROUTE: 'toma-inventario/inventario-apertura/nuevo'
        },
        INVENTARIO_MENSUAL: {
            TITLE: 'Inventario mensual',
            ACCESS: 530312,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta toma de inventario mensual',
            ROUTE: 'toma-inventario/inventario-mensual'
        },
        INVENTARIO_MENSUAL_REGISTRO: {
            TITLE: 'Registro de inventario mensual',
            ACCESS: 530312,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de inventario mensual',
            ROUTE: 'toma-inventario/inventario-mensual/nuevo'
        },
        REPORTES: {
            TITLE: 'Reportes',
            ACCESS: 1001,
            PATH_MODULE: pathModulo,
            DESCRI: 'Reportes',
            ROUTE: 'reportes'
        },
        REPORTE_STOCK_MENSUAL_FAMILIA: {
            TITLE: 'Stock mensual por familia',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reporte de stock mensual por familia',
            ROUTE: 'stock-mensual-familia'
        },
        REPORTE_STOCK_MENSUAL_FAMILIA_COSTOS: {
            TITLE: 'Stock mensual por familia con costos',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reporte de stock mensual por familia con costos',
            ROUTE: 'stock-mensual-familia-costos'
        },
        REPORTE_KARDEX_VALORIZADO: {
            TITLE: 'Kardex valorizado',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reporte de kardex valorizado',
            ROUTE: 'kardex-valorizado'
        },
        REPORTE_VALORIZACION_INVENTARIO_KARDEX: {
            TITLE: 'Valorización de inventario en kardex',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reporte de valorización de inventario en kardex',
            ROUTE: 'valorizacion-inventario-kardex'
        },
        REPORTE_INGRESOS_SALIDAS_MOTIVO: {
            TITLE: 'Ingresos y salidas por motivo',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reporte de ingresos y salidas por motivo',
            ROUTE: 'ingresos-salidas-motivo'
        },
        REPORTE_GUIAS_REMISION_CANJEADAS: {
            TITLE: 'Guías de remisión canjeadas',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reporte de guías de remisión canjeadas',
            ROUTE: 'guias-remision-canjeadas'
        },
        REPORTE_ETIQUETAS_ACTIVAS_CLASES: {
            TITLE: 'Etiquetas activas por clases',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reporte de etiquetas activas por clases',
            ROUTE: 'etiquetas-activas-clases'
        },
        REPORTE_RESUMEN_INGRESOS_SALIDAS_MOTIVO: {
            TITLE: 'Resumen de ingresos y salidas por motivos',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reporte de resumen de ingresos y salidas por motivos',
            ROUTE: 'resumen-ingresos-salidas-motivos'
        },
        REPORTE_RESUMEN_STOCK_VALORIZADO_ALMACEN: {
            TITLE: 'Resumen de stock valorizado por almacén',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reporte de resumen de stock valorizado por almacén',
            ROUTE: 'resumen-stock-valorizado-almacen'
        },
        REPORTE_KARDEX_UNIDADES_FISICAS: {
            TITLE: 'Kardex de unidades físicas',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reporte de kardex de unidades físicas',
            ROUTE: 'kardex-unidades-fisicas'
        },
        REPORTE_GUIA_TRANSITO: {
            TITLE: 'Guía de tránsito',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reporte de guía de tránsito',
            ROUTE: 'guia-transito'
        },
        SOPORTE: {
            TITLE: 'Soporte',
            ACCESS: 1002,
            ROUTE: 'soportes'
        },
        PROCESOS: {
            TITLE: 'Procesos',
            ACCESS: 1002,
            PATH_MODULE: pathModulo,
            DESCRI: 'Soporte - Procesos',
            ROUTE: 'soportes/procesos'
        },
        PROCESO_CALCULO_COSTO_PROMEDIO: {
            TITLE: 'Cálculo de costo promedio',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}soportes/procesos/`,
            DESCRI: 'Soporte - Procesos - Cálculo de costo promedio',
            ROUTE: 'calculo-costo-promedio'
        },
        PROCESO_ACTUALIZA_COSTO_VENTAS: {
            TITLE: 'Actualiza costo de ventas - Dashboard',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}soportes/procesos/`,
            DESCRI: 'Soporte - Procesos - Actualiza costo de ventas - Dashboard',
            ROUTE: 'actualiza-costo-ventas'
        },
        PROCESO_AJUSTA_COSTOS_KARDEX: {
            TITLE: 'Ajusta costos kardex',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}soportes/procesos/`,
            DESCRI: 'Soporte - Procesos - Ajusta costos Kardex',
            ROUTE: 'ajusta-costos-kardex'
        },
        PROCESO_CAMBIA_FECHA_GUIA_KARDEX: {
            TITLE: 'Cambia fecha en guía y kardex',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}soportes/procesos/`,
            DESCRI: 'Soporte - Procesos - ambia fecha en guía y Kardex',
            ROUTE: 'cambia-fecha-guia-kardex'
        },
        PROCESO_CALCULO_COSTO_REPOSICION: {
            TITLE: 'Cálculo de costo de reposición',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}soportes/procesos/`,
            DESCRI: 'Soporte - Procesos - Cálculo de costo de reposición',
            ROUTE: 'calculo-costo-reposicion'
        },
        PROCESO_REPROCESA_SALDO_ETIQUETAS: {
            TITLE: 'Reprocesa saldo de etiquetas',
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}soportes/procesos/`,
            DESCRI: 'Soporte - Procesos - Reprocesa saldo de etiquetas',
            ROUTE: 'reprocesa-saldo-etiquetas'
        },
        ACTUALIZACION_MANUAL_COSTOS: {
            TITLE: 'Actualización manual de costos',
            ACCESS: 1002,
            PATH_MODULE: pathModulo,
            DESCRI: 'Soporte - Actualización manual de costos',
            ROUTE: 'soporte/actualizacion-manual-costos'
        }
    }
}

export const MODULO_LOGISTICA_BUSQUEDA = Object.entries(MODULO_LOGISTICA.ACCESOS).filter(item => item[1].DESCRI != null)
