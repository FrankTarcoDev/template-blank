import { ConfigRoutes } from "../../shared/models/general/utils.interface";

interface AccesosCuentasCobrar {
    PLANILLA: ConfigRoutes
    PLANILLA_COBRANZA: ConfigRoutes
    PLANILLA_CANJES_REFINACIONES: ConfigRoutes
    PLANILLA_DOCUMENTOS_VARIOS: ConfigRoutes
    PLANILLA_EXTORNOS_COBRANZA: ConfigRoutes

    PLANILLA_BANCOS: ConfigRoutes
    PLANILLA_BANCOS_ENVIO_DOCUMENTO_BANCO: ConfigRoutes
    PLANILLA_BANCOS_INGRESO_BANCO: ConfigRoutes
    PLANILLA_BANCOS_RETIRO_BANCO: ConfigRoutes
    PLANILLA_BANCOS_PROTESTO: ConfigRoutes
    PLANILLA_BANCOS_CANCELACION_DESCUENTO: ConfigRoutes
    PLANILLA_BANCOS_CARGO_DOCUMENTO: ConfigRoutes

    CONSULTAS: ConfigRoutes
    CONSULTAS_ESTADO_CUENTA: ConfigRoutes
    CONSULTAS_DOCUMENTOS: ConfigRoutes

    REPORTES: ConfigRoutes

    SOPORTE: ConfigRoutes
    SOPORTE_ACTUALIZACION_NUMEROS_UNICOS_LETRA: ConfigRoutes
    SOPORTE_ACTUALIZACION_NUMEROS_UNICOS_MASIVO: ConfigRoutes
    SOPORTE_ACTUALIZACION_SALDOS_MIGRADOS: ConfigRoutes
    SOPORTE_CAMBIO_UBICACION: ConfigRoutes
    SOPORTE_AVISO_VENCIMIENTO: ConfigRoutes
    SOPORTE_AVISO_VENCIMIENTO_VENCIDOS: ConfigRoutes
    SOPORTE_AVISO_VENCIMIENTO_POR_VENCER: ConfigRoutes
    SOPORTE_AVISO_VENCIMIENTO_TODOS: ConfigRoutes
    SOPORTE_AVISO_VENCIMIENTO_ENVIO: ConfigRoutes

    SOPORTE_CAMBIO_DOCUMENTO: ConfigRoutes
    PLANILLA_COBRANZA_REGISTER: ConfigRoutes
    PLANILLA_COBRANZA_EDIT: ConfigRoutes
    PLANILLA_CANJES_REFINACIONES_REGISTER: ConfigRoutes
    PLANILLA_CANJES_REFINACIONES_EDIT: ConfigRoutes
    PLANILLA_DOCUMENTOS_VARIOS_REGISTER: ConfigRoutes
    PLANILLA_DOCUMENTOS_VARIOS_EDIT: ConfigRoutes
    PLANILLA_BANCOS_ENVIO_DOCUMENTO_BANCO_REGISTER: ConfigRoutes
    PLANILLA_BANCOS_ENVIO_DOCUMENTO_BANCO_EDIT: ConfigRoutes
    REPORTES_DOCUMENTOS_PENDIENTES: ConfigRoutes
    REPORTES_DOCUMENTOS_CANCELADOS: ConfigRoutes
    REPORTES_DOCUMENTOS_PENDIENTES_FECHA: ConfigRoutes
    PLANILLA_RENOVACION_REGISTER: ConfigRoutes
    PLANILLA_RENOVACION_EDIT: ConfigRoutes
    PLANILLA_RENOVACION : ConfigRoutes
}


interface ModuloCuentasCobrar {
    ID: number
    ACCESOS: AccesosCuentasCobrar
}

const pathModulo = '/cuentas-cobrar/'

export const MODULO_CUENTA_COBRAR: ModuloCuentasCobrar = {
    ID: 2,
    ACCESOS: {
        PLANILLA: {
            TITLE: "Planilla",
            ACCESS: 30104
        },
        PLANILLA_COBRANZA: {
            TITLE: "Cobranza",
            ACCESS: 23010401,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de planilla de cobranza',
            ROUTE: 'consultas/planilla-cobranza'
        },
        PLANILLA_COBRANZA_REGISTER: {
            TITLE: "Cobranza",
            ACCESS: 23010401,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de planilla de cobranza - Cuentas por cobrar',
            ROUTE: 'planilla-cobranza/nuevo'
        },
        PLANILLA_COBRANZA_EDIT: {
            TITLE: "Cobranza",
            ACCESS: 23010401,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de planilla de cobranza - Cuentas por cobrar',
            ROUTE: 'planilla-cobranza/editar/:libro/:periodo/:mes/:asiento'
        },
        PLANILLA_CANJES_REFINACIONES: {
            TITLE: "Canjes y refinanciaciones",
            ACCESS: 23010402,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de planilla de canjes y refinanciaciones - Cuentas por cobrar',
            ROUTE: 'consultas/planilla-canjes'
        },
        PLANILLA_CANJES_REFINACIONES_REGISTER: {
            TITLE: "Canjes y refinanciaciones",
            ACCESS: 23010402,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de planilla de canjes y refinanciaciones - Cuentas por cobrar',
            ROUTE: 'planilla-canjes/nuevo'
        },
        PLANILLA_CANJES_REFINACIONES_EDIT: {
            TITLE: "Canjes y refinanciaciones",
            ACCESS: 23010402,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de planilla de canjes y refinanciaciones - Cuentas por cobrar',
            ROUTE: 'planilla-canjes/editar/:libro/:periodo/:mes/:asiento'
        },
        PLANILLA_DOCUMENTOS_VARIOS: {
            TITLE: "Documentos varios",
            ACCESS: 23010403,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de planilla de documentos varios - Cuentas por cobrar',
            ROUTE: 'consultas/documentos-varios'
        },
        PLANILLA_DOCUMENTOS_VARIOS_REGISTER: {
            TITLE: "Documentos varios",
            ACCESS: 23010403,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de planilla de documentos varios - Cuentas por cobrar',
            ROUTE: 'planilla-documentos-varios/nuevo'
        },
        PLANILLA_DOCUMENTOS_VARIOS_EDIT: {
            TITLE: "Documentos varios",
            ACCESS: 23010403,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de planilla de documentos varios - Cuentas por cobrar',
            ROUTE: 'planilla-documentos-varios/editar/:libro/:periodo/:mes/:asiento'
        },
        PLANILLA_EXTORNOS_COBRANZA: {
            TITLE: "Extorno de cobranza",
            ACCESS: 23010403,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de extorno de cobranza - Cuentas por cobrar',
            ROUTE: 'consultas/planilla-extorno-cobranza'
        },


        PLANILLA_BANCOS: {
            TITLE: "Planilla bancos",
            ACCESS: 30104
        },
        PLANILLA_BANCOS_ENVIO_DOCUMENTO_BANCO: {
            TITLE: "Envió de documentos al banco",
            ACCESS: 23010401,
            PATH_MODULE: pathModulo,
            DESCRI: 'Envió de documentos al banco - Cuentas por cobrar',
            ROUTE: 'consultas/documentos-bancos'
        },
        PLANILLA_BANCOS_ENVIO_DOCUMENTO_BANCO_REGISTER: {
            TITLE: "Envió de documentos al banco",
            ACCESS: 23010401,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de envió de documentos al banco - Cuentas por cobrar',
            ROUTE: 'planilla-bancos/nuevo'
        },
        PLANILLA_BANCOS_ENVIO_DOCUMENTO_BANCO_EDIT: {
            TITLE: "Envió de documentos al banco",
            ACCESS: 23010401,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de envió de documentos al banco - Cuentas por cobrar',
            ROUTE: 'planilla-bancos/editar/:libro/:periodo/:mes/:asiento'
        },
        PLANILLA_BANCOS_INGRESO_BANCO: {
            TITLE: "Planilla de ingreso a banco",
            ACCESS: 23010402,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de planilla de ingreso a banco - Cuentas por cobrar',
            ROUTE: 'consultas/planilla-ingreso-banco'
        },
        PLANILLA_BANCOS_RETIRO_BANCO: {
            TITLE: "Planilla de retiro a banco",
            ACCESS: 23010403,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de planilla de retiro a banco - Cuentas por cobrar',
            ROUTE: 'consultas/planilla-retiro-banco'
        },
        PLANILLA_BANCOS_PROTESTO: {
            TITLE: "Planilla de protesto",
            ACCESS: 23010403,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de planilla de protesto - Cuentas por cobrar',
            ROUTE: 'consultas/planilla-protesto'
        },

        PLANILLA_BANCOS_CANCELACION_DESCUENTO: {
            TITLE: "Planilla de cancelación de descuento",
            ACCESS: 23010403,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de planilla de cancelación de descuento - Cuentas por cobrar',
            ROUTE: 'consultas/planilla-cancelacion-descuento'
        },

        PLANILLA_BANCOS_CARGO_DOCUMENTO: {
            TITLE: "Planilla de cargo por documento",
            ACCESS: 23010403,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de planilla de cargo por documento - Cuentas por cobrar',
            ROUTE: 'consultas/planilla-cargo-documento'
        },


        CONSULTAS: {
            TITLE: "Consultas",
            ACCESS: 1000,
        },

        CONSULTAS_ESTADO_CUENTA: {
            TITLE: "Estado de cuenta",
            ACCESS: 2100004,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta estado de cuenta - Cuentas por cobrar',
            ROUTE: 'consultas/estado-cuenta'
        },

        CONSULTAS_DOCUMENTOS: {
            TITLE: "Documentos",
            ACCESS: 2100004,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta documentos - Cuentas por cobrar',
            ROUTE: 'consultas/documentos'
        },

        REPORTES: {
            TITLE: "Reportes",
            ACCESS: 1001,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reportes - Cuentas por cobrar',
            ROUTE: 'reportes'
        },
        REPORTES_DOCUMENTOS_PENDIENTES: {
            TITLE: "Documentos pendientes",
            ACCESS: 1001,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reportes de documentos pendientes - Cuentas por cobrar',
            ROUTE: 'documentos-pendientes'
        },
        REPORTES_DOCUMENTOS_CANCELADOS: {
            TITLE: "Documentos cancelados",
            ACCESS: 1001,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reportes de documentos cancelados - Cuentas por cobrar',
            ROUTE: 'documentos-cancelados'
        },
        REPORTES_DOCUMENTOS_PENDIENTES_FECHA: {
            TITLE: "Documentos pendientes a fecha",
            ACCESS: 1001,
            PATH_MODULE: `${pathModulo}reportes/`,
            DESCRI: 'Reportes de documentos pendientes a fecha - Cuentas por cobrar',
            ROUTE: 'documentos-pendientes-fecha'
        },

        SOPORTE: {
            TITLE: "Soporte",
            ACCESS: 1000
        },

        SOPORTE_ACTUALIZACION_NUMEROS_UNICOS_LETRA: {
            TITLE: "Actualizacion de números únicos por letra",
            ACCESS: 23010405,
            PATH_MODULE: pathModulo,
            DESCRI: 'Actualización de números únicos por letra - Cuentas por pagar',
            ROUTE: 'soporte/actualizacion-numeros-unicos-letra'
        },

        SOPORTE_ACTUALIZACION_NUMEROS_UNICOS_MASIVO: {
            TITLE: "Actualizacion de números únicos masivo",
            ACCESS: 23010406,
            PATH_MODULE: pathModulo,
            DESCRI: 'Actualización de números únicos masivo - Cuentas por pagar',
            ROUTE: 'soporte/actualizacion-numeros-unicos-masivo'
        },

        SOPORTE_ACTUALIZACION_SALDOS_MIGRADOS: {
            TITLE: "Actualizacion de saldos migrados",
            ACCESS: 23010406,
            PATH_MODULE: pathModulo,
            DESCRI: 'Actualización de saldos migrados - Cuentas por cobrar',
            ROUTE: 'soporte/actualizacion-saldos-migrados-cxc'
        },

        SOPORTE_CAMBIO_UBICACION: {
            TITLE: "Cambio de ubicación",
            ACCESS: 23010406,
            PATH_MODULE: pathModulo,
            DESCRI: 'Cambio de ubicación - Cuentas por cobrar',
            ROUTE: 'soporte/cambio-ubicacion'
        },

        SOPORTE_AVISO_VENCIMIENTO: {
            TITLE: "Aviso de vencimiento",
            ACCESS: 23010406,
            PATH_MODULE: pathModulo,
            DESCRI: 'Aviso de vencimiento - Cuentas por cobrar',
            ROUTE: 'soporte/aviso-vencimiento'
        },

        SOPORTE_AVISO_VENCIMIENTO_VENCIDOS: {
            TITLE: "Vencidos",
            ACCESS: 23010406,
            PATH_MODULE: `${pathModulo}soporte/aviso-vencimiento/`,
            DESCRI: 'Aviso de vencimiento - Cuentas por cobrar - Vencidos',
            ROUTE: 'vencidos'
        },

        SOPORTE_AVISO_VENCIMIENTO_POR_VENCER: {
            TITLE: "Por vencer",
            ACCESS: 23010406,
            PATH_MODULE: `${pathModulo}soporte/aviso-vencimiento/`,
            DESCRI: 'Aviso de vencimiento - Cuentas por cobrar - Por vencer',
            ROUTE: 'por-vencer'
        },

        SOPORTE_AVISO_VENCIMIENTO_TODOS: {
            TITLE: "Todos",
            ACCESS: 23010406,
            PATH_MODULE: `${pathModulo}soporte/aviso-vencimiento/`,
            DESCRI: 'Aviso de vencimiento - Cuentas por cobrar - Todos',
            ROUTE: 'todos'
        },

        SOPORTE_AVISO_VENCIMIENTO_ENVIO: {
            TITLE: "Envio masivo a clientes",
            ACCESS: 23010406,
            PATH_MODULE: `${pathModulo}soporte/aviso-vencimiento/`,
            DESCRI: 'Aviso de vencimiento - Cuentas por cobrar - Envio masivo a clientes',
            ROUTE: 'envio'
        },

        SOPORTE_CAMBIO_DOCUMENTO: {
            TITLE: "Cambio de documento",
            ACCESS: 23010406,
            PATH_MODULE: pathModulo,
            DESCRI: 'Cambio de documento - Cuentas por cobrar',
            ROUTE: 'soporte/cambio-documento'
        },
        PLANILLA_RENOVACION_REGISTER: {
            TITLE: "Renovación",
            ACCESS: 23010402,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de planilla de renovación - Cuentas por cobrar',
            ROUTE: 'planilla-renovacion/nuevo'
        },
        PLANILLA_RENOVACION_EDIT: {
            TITLE: "Renovación",
            ACCESS: 23010402,
            PATH_MODULE: pathModulo,
            DESCRI: 'Registro de planilla de renovación - Cuentas por cobrar',
            ROUTE: 'planilla-renovacion/editar/:libro/:periodo/:mes/:asiento'
        },
        PLANILLA_RENOVACION: {
            TITLE: "Planilla de renovaciones",
            ACCESS: 23010402,
            PATH_MODULE: pathModulo,
            DESCRI: 'Consulta de planilla de renovación - Cuentas por cobrar',
            ROUTE: 'consultas/planilla-renovacion'
        }
    }
}

export const MODULO_CUENTA_COBRAR_BUSQUEDA = Object.entries(MODULO_CUENTA_COBRAR.ACCESOS).filter(item => item[1].DESCRI != null)
