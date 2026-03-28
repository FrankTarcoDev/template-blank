import { ConfigRoutes } from "../../shared/models/general/utils.interface";

interface AccesosCuentasPagar {
    PLANILLA: ConfigRoutes
    PLANILLA_PAGO: ConfigRoutes
    PLANILLA_PAGO_REGISTRO: ConfigRoutes
    PLANILLA_PAGO_EDITAR: ConfigRoutes
    PLANILLA_CANJES_REFINACIONES: ConfigRoutes
    PLANILLA_CANJES_REFINACIONES_REGISTRO: ConfigRoutes
    PLANILLA_CANJES_REFINACIONES_EDITAR: ConfigRoutes
    PLANILLA_DOCUMENTOS_VARIOS: ConfigRoutes
    PLANILLA_DOCUMENTOS_VARIOS_REGISTRO: ConfigRoutes
    PLANILLA_DOCUMENTOS_VARIOS_EDITAR: ConfigRoutes
    PLANILLA_DOCUMENTOS_VARIOS_CARGOS_ABONOS: ConfigRoutes
    PLANILLA_DOCUMENTOS_VARIOS_CARGOS_ABONOS_REGISTRO: ConfigRoutes
    PLANILLA_DOCUMENTOS_VARIOS_CARGOS_ABONOS_EDITAR: ConfigRoutes
    CONSULTAS: ConfigRoutes
    CONSULTAS_ESTADO_CUENTA: ConfigRoutes
    REPORTES: ConfigRoutes
    REPORTES_DOCUMENTOS_PENDIENTES: ConfigRoutes
    REPORTES_DOCUMENTOS_CANCELADOS: ConfigRoutes
    REPORTES_DOCUMENTOS_PENDIENTES_FECHA: ConfigRoutes
    REPORTES_DETRACCION: ConfigRoutes
    SOPORTE: ConfigRoutes
    SOPORTE_ACTUALIZACION_SALDOS_MIGRADOS: ConfigRoutes
}

interface ModuloCuentasPagar {
    ID: number
    ACCESOS: AccesosCuentasPagar
}

const pathModulo = '/cuentas-pagar/'

export const MODULO_CUENTA_PAGAR: ModuloCuentasPagar = {
    ID: 12,
    ACCESOS: {
        PLANILLA: {
            TITLE: "Planilla",
            ACCESS: 1000
        },
        PLANILLA_PAGO: {
            TITLE: "Planilla de pago",
            ACCESS: 12100005,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de planilla de pago',
            ROUTE: 'consultas/planilla-pago'
        },
        PLANILLA_PAGO_REGISTRO: {
            TITLE: "Planilla de pago de documentos",
            ACCESS: 12100005,
            PATH_MODULE: pathModulo,
            DESCRI: 'Planilla de pagos - Registro de planilla de pago de documentos',
            ROUTE: 'planilla-pago/nuevo'
        },
        PLANILLA_PAGO_EDITAR: {
            TITLE: "Planilla de pago de documentos",
            ACCESS: 12100005,
            PATH_MODULE: pathModulo,
            DESCRI: 'Planilla de pagos - Registro de planilla de pago de documentos',
            ROUTE: 'planilla-pago/editar/:libro/:periodo/:mes/:asiento'
        },
        PLANILLA_CANJES_REFINACIONES: {
            TITLE: "Canjes y refinanciaciones",
            ACCESS: 12100006,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de planilla de canjes y refinanciaciones',
            ROUTE: 'consultas/planilla-canjes'
        },
        PLANILLA_CANJES_REFINACIONES_REGISTRO: {
            TITLE: "Planilla de canjes y refinanciaciones",
            ACCESS: 12100005,
            PATH_MODULE: pathModulo,
            DESCRI: 'Canjes y Refinanciaciones - Planilla de canjes y refinanciaciones',
            ROUTE: 'planilla-canjes/nuevo'
        },
        PLANILLA_CANJES_REFINACIONES_EDITAR: {
            TITLE: "Planilla de canjes y refinanciaciones",
            ACCESS: 12100005,
            PATH_MODULE: pathModulo,
            DESCRI: 'Canjes y Refinanciaciones - Editar planilla de canjes y refinanciaciones',
            ROUTE: 'planilla-canjes/editar/:libro/:periodo/:mes/:asiento'
        },
        PLANILLA_DOCUMENTOS_VARIOS: {
            TITLE: "Documentos varios",
            ACCESS: 12100007,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de planilla de documentos varios',
            ROUTE: 'consultas/documentos-varios'
        },
        PLANILLA_DOCUMENTOS_VARIOS_REGISTRO: {
            TITLE: "Planilla de documentos varios proveedor",
            ACCESS: 12100007,
            PATH_MODULE: pathModulo,
            DESCRI: 'Documentos varios - Planilla de documentos varios proveedor',
            ROUTE: 'documentos-varios/nuevo'
        },
        PLANILLA_DOCUMENTOS_VARIOS_EDITAR: {
            TITLE: "Planilla de documentos varios proveedor",
            ACCESS: 12100007,
            PATH_MODULE: pathModulo,
            DESCRI: 'Documentos varios - Editar planilla de documentos varios proveedor',
            ROUTE: 'documentos-varios/editar/:libro/:periodo/:mes/:asiento'
        },
        PLANILLA_DOCUMENTOS_VARIOS_CARGOS_ABONOS: {
            TITLE: "Documentos varios con cargos y abonos",
            ACCESS: 12100007,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de planilla de documentos varios con cargos y abonos',
            ROUTE: 'consultas/documentos-varios-cargos-abonos'
        },
        PLANILLA_DOCUMENTOS_VARIOS_CARGOS_ABONOS_REGISTRO: {
            TITLE: "Planilla de documentos varios con cargos y abonos",
            ACCESS: 12100007,
            PATH_MODULE: pathModulo,
            DESCRI: 'Planilla de documentos varios con cargos y abonos',
            ROUTE: 'documentos-varios-cargos-abonos/nuevo'
        },
        PLANILLA_DOCUMENTOS_VARIOS_CARGOS_ABONOS_EDITAR: {
            TITLE: "Planilla de documentos varios con cargos y abonos",
            ACCESS: 12100007,
            PATH_MODULE: pathModulo,
            DESCRI: 'Planilla de documentos varios con cargos y abonos',
            ROUTE: 'documentos-varios-cargos-abonos/editar/:libro/:periodo/:mes/:asiento'
        },
        CONSULTAS: {
            TITLE: "Consultas",
            ACCESS: 1001,
        },

        CONSULTAS_ESTADO_CUENTA: {
            TITLE: "Estado de cuenta",
            ACCESS: 12100104,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta estado de cuenta - Cuentas por pagar',
            ROUTE: 'consultas/estado-cuenta'
        },

        REPORTES: {
            TITLE: "Reportes",
            ACCESS: 1002,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reportes - Cuentas por pagar',
            ROUTE: 'reportes'
        },
        REPORTES_DOCUMENTOS_PENDIENTES: {
            TITLE: "Documentos pendientes",
            ACCESS: 1001,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reportes de documentos pendientes - Cuentas por pagar',
            ROUTE: 'documentos-pendientes'
        },
        REPORTES_DOCUMENTOS_CANCELADOS: {
            TITLE: "Documentos cancelados",
            ACCESS: 1001,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reportes de documentos cancelados - Cuentas por pagar',
            ROUTE: 'documentos-cancelados'
        },
        REPORTES_DOCUMENTOS_PENDIENTES_FECHA: {
            TITLE: "Documentos pendientes a fecha",
            ACCESS: 1001,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reportes de documentos pendientes a fecha - Cuentas por pagar',
            ROUTE: 'documentos-pendientes-fecha'
        },
        REPORTES_DETRACCION: {
            TITLE: "Detracción",
            ACCESS: 1001,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reportes de detracción - Cuentas por pagar',
            ROUTE: 'detraccion'
        },


        SOPORTE: {
            TITLE: "Soporte",
            ACCESS: 1000
        },

        SOPORTE_ACTUALIZACION_SALDOS_MIGRADOS: {
            TITLE: "Actualizacion de saldos migrados",
            ACCESS: 23010406,
            PATH_MODULE: pathModulo,
            DESCRI: 'Actualización de saldos migrados - Cuentas por pagar',
            ROUTE: 'soporte/actualizacion-saldos-migrados-cxp'
        }
    }
}

export const MODULO_CUENTA_PAGAR_BUSQUEDA = Object.entries(MODULO_CUENTA_PAGAR.ACCESOS).filter(item => item[1].DESCRI != null)
