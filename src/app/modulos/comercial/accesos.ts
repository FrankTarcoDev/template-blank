import { ConfigRoutes } from "../../shared/models/general/utils.interface";

interface AccesosComercial {
    COTIZACION: ConfigRoutes
    COTIZACION_REGISTRO: ConfigRoutes
    COTIZACION_PRODUCCION: ConfigRoutes
    COTIZACION_PRODUCCION_REGISTRO: ConfigRoutes
    ORDEN_PEDIDO: ConfigRoutes
    ORDEN_PEDIDO_REGISTRO: ConfigRoutes
    ORDEN_PEDIDO_PRODUCCION: ConfigRoutes
    ORDEN_PEDIDO_PRODUCCION_REGISTRO: ConfigRoutes
    GUIA_REMISION: ConfigRoutes
    GUIA_REMISION_REGISTRO: ConfigRoutes
    COMPROBANTE_VENTA: ConfigRoutes
    PERCEPCIONES: ConfigRoutes
    CONSULTA_PERCEPCION: ConfigRoutes
    REGISTRO_PERCEPCION: ConfigRoutes
    ORDEN_DEVOLUCION: ConfigRoutes
    ORDEN_DEVOLUCION_REGISTRO: ConfigRoutes
    FACTURAS_GUIAS: ConfigRoutes
    CONSULTAS: ConfigRoutes
    COMUNICACION_BAJA: ConfigRoutes
    RESUMEN_DIARIO: ConfigRoutes
    CPE_ANTICIPO_CLIENTE: ConfigRoutes
    SOPORTE: ConfigRoutes
    ACTIVAR_DOCUMENTOS_ANULADOS: ConfigRoutes
    DESBLOQUEAR_DOCUMENTOS: ConfigRoutes
    GUIA_REMISION_EXTEMPORANEO_REGISTRO: ConfigRoutes
    COMISIONES: ConfigRoutes
    MANTENIMIENTO: ConfigRoutes
    COMPROBANTE_VENTA_REGISTRO: ConfigRoutes,
    COMPROBANTE_DEVOLUCION_RECARGO: ConfigRoutes
    COMPROBANTE_DEVOLUCION_RECARGO_REGISTRO: ConfigRoutes
    COMPROBANTE_VENTA_EXTEMPORANEO_REGISTRO: ConfigRoutes
    PERCEPCIONES_REPORTES: ConfigRoutes
    REPORTE_REGISTRO_PERCEPCIONES: ConfigRoutes
    REPORTE_REGISTRO_PERCEPCIONES_CLIENTE: ConfigRoutes
    REPORTE_REGISTRO_REGIMEN_PERCEPCIONES: ConfigRoutes
    REPORTE_REGISTRO_VENTAS: ConfigRoutes
    REPORTE_COSTO_VENTAS: ConfigRoutes
    REPORTE_MARGEN_UTILIDAD: ConfigRoutes
    REPORTE_EXTRACTO_VENTAS: ConfigRoutes
    REPORTE_RESUMEN_VENTAS_COMPRAS: ConfigRoutes
    REPORTE_REGISTRO_GUIAS: ConfigRoutes
    REPORTES_COMERCIAL_GENERAL: ConfigRoutes
    REPORTES_COMISIONES: ConfigRoutes
    REPORTE_COMISIONES_RESUMIDO: ConfigRoutes
    REPORTE_COMISIONES_DETALLADO: ConfigRoutes
}

interface ModuloComercial {
    ID: number
    ACCESOS: AccesosComercial
}

const pathModulo = '/comercial/'

export const MODULO_COMERCIAL: ModuloComercial = {
    ID: 3,
    ACCESOS: {
        COTIZACION: {
            TITLE: 'Cotizaciones',
            ACCESS: 201,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Consulta de cotizaciones',
            ROUTE: 'cotizacion'
        },

        COTIZACION_REGISTRO: {
            TITLE: 'Registro de cotizaciones',
            ACCESS: 201,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Registro de cotizaciones',
            ROUTE: 'cotizacion/nuevo'
        },

        COTIZACION_PRODUCCION: {
            TITLE: 'Cotizaciones por producción',
            ACCESS: 207,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Consulta de cotizaciones por producción',
            ROUTE: 'cotizacion-produccion'
        },

        COTIZACION_PRODUCCION_REGISTRO: {
            TITLE: 'Registro de cotizaciones por producción',
            ACCESS: 207,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Registro de cotizaciones por producción',
            ROUTE: 'cotizacion-produccion/nuevo'
        },

        ORDEN_PEDIDO: {
            TITLE: 'Órdenes de pedido',
            ACCESS: 202,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Consulta de orden de pedido',
            ROUTE: 'orden-pedido'
        },

        ORDEN_PEDIDO_REGISTRO: {
            TITLE: 'Registro de órdenes de pedido',
            ACCESS: 202,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Registro de ordenes de pedido',
            ROUTE: 'orden-pedido/nuevo'
        },

        ORDEN_PEDIDO_PRODUCCION: {
            TITLE: 'Órdenes de pedido por producción',
            ACCESS: 208,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Consulta de orden de pedido por producción',
            ROUTE: 'orden-pedido-produccion'
        },

        ORDEN_PEDIDO_PRODUCCION_REGISTRO: {
            TITLE: 'Registro de órdenes de pedido por producción',
            ACCESS: 202,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Registro de ordenes de pedido',
            ROUTE: 'orden-pedido-produccion/nuevo'
        },
        GUIA_REMISION: {
            TITLE: 'Guia de remisión',
            ACCESS: 203,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Consulta de guías de remisión',
            ROUTE: 'guia-remision'
        },

        GUIA_REMISION_REGISTRO: {
            TITLE: 'Registro de guías de remisión',
            ACCESS: 203,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Registro de guías de remisión',
            ROUTE: 'guia-remision/nuevo'
        },

        COMPROBANTE_VENTA: {
            TITLE: 'Factura / Boleta',
            ACCESS: 204,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Consulta de factura / boleta',
            ROUTE: 'comprobante-venta'
        },

        COMPROBANTE_VENTA_REGISTRO: {
            TITLE: 'Registro de Factura / Boleta',
            ACCESS: 204,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Registro de factura / boleta',
            ROUTE: 'comprobante-venta/nuevo'
        },
         COMPROBANTE_VENTA_EXTEMPORANEO_REGISTRO: {
            TITLE: 'Comprobante extemporaneo',
            ACCESS: 3100101,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Registro de comprobantes de venta extemporáneo',
            ROUTE: 'comprobante-venta-extemporaneo/nuevo'
        },
        COMPROBANTE_DEVOLUCION_RECARGO: {
            TITLE: 'Nota de crédito / Débito',
            ACCESS: 204,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Consulta de notas de crédito y débito',
            ROUTE: 'comprobante-devolucion-recargo'
        },
        COMPROBANTE_DEVOLUCION_RECARGO_REGISTRO: {
            TITLE: 'Nota de crédito / Débito',
            ACCESS: 204,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Registro de notas de crédito y débito',
            ROUTE: 'comprobante-devolucion-recargo/nuevo'
        },
        PERCEPCIONES: {
            TITLE: 'Percepciones',
            ACCESS: 400
        },
        CONSULTA_PERCEPCION: {
            TITLE: 'Consultas',
            ACCESS: 4000,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Consulta de comprobante de percepción',
            ROUTE: 'percepciones/comprobante-percepcion'
        },

        REGISTRO_PERCEPCION: {
            TITLE: 'Registro de comprobantes de percepción',
            ACCESS: 4000,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Registro de comprobante de percepción',
            ROUTE: 'percepciones/comprobante-percepcion/nuevo'
        },

        PERCEPCIONES_REPORTES: {
            TITLE: 'Reportes',
            ACCESS: 4001,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Reportes de percepciones',
            ROUTE: 'percepciones/reportes'
        },

        ORDEN_DEVOLUCION: {
            TITLE: 'Órdenes de devolución',
            ACCESS: 205,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Consulta de orden de devolución',
            ROUTE: 'orden-devolucion'
        },

        ORDEN_DEVOLUCION_REGISTRO: {
            TITLE: 'Registro de órdenes de devolución',
            ACCESS: 202,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Registro de orden de devolución',
            ROUTE: 'orden-devolucion/nuevo'
        },

        FACTURAS_GUIAS: {
            TITLE: 'Factura/Guías',
            ACCESS: 206,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Consulta de comprobante de facturas guía',
            ROUTE: 'comprobante-factura-guia'
        },


        CONSULTAS: {
            TITLE: 'Consultas',
            ACCESS: 300
        },

        COMUNICACION_BAJA: {
            TITLE: 'Comunicación de baja',
            ACCESS: 330003,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Consulta de comunicación de baja',
            ROUTE: 'consultas/comunicacion-baja'
        },
        RESUMEN_DIARIO: {
            TITLE: 'Resumen diario',
            ACCESS: 330004,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Consulta de resumen diario',
            ROUTE: 'consultas/resumen-diario'
        },
        CPE_ANTICIPO_CLIENTE: {
            TITLE: 'CPE anticipos cliente',
            ACCESS: 330004,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Consulta de CPE anticipos cliente',
            ROUTE: 'consultas/cpe-anticipos-cliente'
        },
        SOPORTE: {
            TITLE: 'Soporte',
            ACCESS: 1001
        },
        ACTIVAR_DOCUMENTOS_ANULADOS: {
            TITLE: 'Activar docs. anulados',
            ACCESS: 3100102,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Activar documentos anulados',
            ROUTE: 'soporte/activar-documentos-anulados'
        },
        DESBLOQUEAR_DOCUMENTOS: {
            TITLE: 'Desbloquear documentos',
            ACCESS: 3100102,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Desbloquear documentos',
            ROUTE: 'soporte/desbloquear-documentos'
        },

        GUIA_REMISION_EXTEMPORANEO_REGISTRO: {
            TITLE: 'Guías de remisión extemporáneo',
            ACCESS: 3100101,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Registro de guías de remisión extemporáneo',
            ROUTE: 'guia-remision-extemporaneo/nuevo'
        },
        COMISIONES: {
            TITLE: 'Comisiones',
            ACCESS: 201
        },
        MANTENIMIENTO: {
            TITLE: 'Mantenimiento',
            ACCESS: 201,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Comisiones mensuales por vendedor',
            ROUTE: 'comisiones/mantenimiento'
        },
        REPORTES_COMISIONES:{
            TITLE: 'Reportes de comisiones',
            ACCESS: 201,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Reportes de comisiones',
            ROUTE: 'comisiones/reportes'
        },
        REPORTE_COMISIONES_RESUMIDO:{
            TITLE: 'Reporte resumido',
            ACCESS: 201,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Reportes de comisiones resumido',
            ROUTE: 'resumido'
        },
        REPORTE_COMISIONES_DETALLADO:{
            TITLE: 'Reporte detallado',
            ACCESS: 201,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Reportes de comisiones detallado',
            ROUTE: 'detallado'
        },
        REPORTE_REGISTRO_PERCEPCIONES:{
            TITLE: 'Registro de percepciones',
            ACCESS: 4001,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Registro de percepciones',
            ROUTE: 'registro-percepciones'
        },
        REPORTE_REGISTRO_PERCEPCIONES_CLIENTE:{
            TITLE: 'Registro de percepciones por cliente',
            ACCESS: 4001,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Registro de percepciones por cliente',
            ROUTE: 'registro-percepciones-cliente'
        },
        REPORTE_REGISTRO_REGIMEN_PERCEPCIONES:{
            TITLE: 'Registro de régimen de percepciones',
            ACCESS: 4001,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Registro de régimen de percepciones',
            ROUTE: 'registro-regimen-percepciones'
        },
        REPORTES_COMERCIAL_GENERAL:{
            TITLE: 'Reportes',
            ACCESS: 1000,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Reportes comercial',
            ROUTE: 'reportes/general'
        },
        REPORTE_REGISTRO_VENTAS: {
            TITLE: 'Registro de Ventas',
            ACCESS: 3100001,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Reporte de registro de ventas',
            ROUTE: 'registro-ventas'
        },
        REPORTE_COSTO_VENTAS: {
            TITLE: 'Costo de Ventas',
            ACCESS: 3100002,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Reporte de costo de ventas',
            ROUTE: 'costo-ventas'
        },
        REPORTE_MARGEN_UTILIDAD: {
            TITLE: 'Margen de Utilidad',
            ACCESS: 3100003,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Reporte de margen de utilidad',
            ROUTE: 'margen-utilidad'
        },
        REPORTE_EXTRACTO_VENTAS: {
            TITLE: 'Extracto de Ventas',
            ACCESS: 3100004,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Reporte de extracto de ventas',
            ROUTE: 'extracto-ventas'
        },
        REPORTE_RESUMEN_VENTAS_COMPRAS: {
            TITLE: 'Resumen de Ventas y Compras',
            ACCESS: 3100001,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Reporte de resumen de ventas y compras',
            ROUTE: 'resumen-ventas-compras'
        },
        REPORTE_REGISTRO_GUIAS: {
            TITLE: 'Registro de Guías',
            ACCESS: 3100001,
            PATH_MODULE: pathModulo,
            DESCRI: 'Comercial - Reporte de registro de guías',
            ROUTE: 'registro-guias'
        }
        
    }
}

export const MODULO_COMERCIAL_BUSQUEDA = Object.entries(MODULO_COMERCIAL.ACCESOS).filter(item => item[1].DESCRI != null)
