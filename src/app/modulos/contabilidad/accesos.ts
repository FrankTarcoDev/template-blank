import { ConfigRoutes } from "@shared/models/general/utils.interface";

interface AccesosContabilidad {
  CONFIGURACION: ConfigRoutes;
  CONFIGURACION_OPERACIONES: ConfigRoutes;
  CONFIGURACION_PERIODOS_CONTABLES: ConfigRoutes;
  CONFIGURACION_TIPO_ANALITICA: ConfigRoutes;
  CONFIGURACION_PROYECTOS: ConfigRoutes;
  CONFIGURACION_CENTRO_COSTO: ConfigRoutes;
  CONFIGURACION_LIBROS_CONTABLES: ConfigRoutes;
  CONFIGURACION_CUENTAS_POR_LIBROS: ConfigRoutes;
  CONFIGURACION_TIPO_DOCUMENTO: ConfigRoutes;
  CONFIGURACION_MOTIVOS_DESTINO: ConfigRoutes;
  CONFIGURACION_CHEQUES: ConfigRoutes;
  CONFIGURACION_UBICACIONES: ConfigRoutes;
  CONFIGURACION_CIERRE_CONTABLE: ConfigRoutes;

  MANTENER_ASIENTO: ConfigRoutes;
  MANTENER_ASIENTO_APERTURA: ConfigRoutes;
  MANTENER_ASIENTO_REGISTRO: ConfigRoutes;
  MANTENER_ASIENTO_REGISTRO_NUEVO: ConfigRoutes;
  MANTENER_ASIENTO_CONSULTA: ConfigRoutes;

  REGISTRO_COMPRAS: ConfigRoutes;
  REGISTRO_COMPRAS_REGISTRO: ConfigRoutes;

  CAJA_CHICA:ConfigRoutes;
  CAJA_CHICA_REGISTRO: ConfigRoutes;

  CONCILIACION_BANCARIA:ConfigRoutes
  CORRIGE_ASIENTOS:ConfigRoutes

  DIFERENCIA_CAMBIO:ConfigRoutes
  DIFERENCIA_CAMBIO_CUENTA_ANALISIS:ConfigRoutes
  DIFERENCIA_CAMBIO_CUENTA:ConfigRoutes
  DIFERENCIA_CAMBIO_AJUSTE_REDONDEO:ConfigRoutes

  DOLARIZACION:ConfigRoutes
  DOLARIZACION_SOLES:ConfigRoutes
  DOLARIZACION_CUENTA:ConfigRoutes
  DOLARIZACION_CUENTA_ANALISIS:ConfigRoutes

  ASIENTO_CIERRE:ConfigRoutes
  ASIENTO_CIERRE_ESTANDAR:ConfigRoutes
  ASIENTO_CIERRE_PERSONALIZADO:ConfigRoutes

  RETENCIONES:ConfigRoutes
  RETENCIONES_CONSULTAS:ConfigRoutes
  RETENCIONES_REGISTRO:ConfigRoutes
  RETENCIONES_REPORTES:ConfigRoutes
  RETENCIONES_REPORTES_PROVEEDOR:ConfigRoutes
  RETENCIONES_REPORTES_REGISTRO:ConfigRoutes
  RETENCIONES_REPORTES_LIBRO:ConfigRoutes
  
  PROVISION_OBLIGACIONES:ConfigRoutes
  CONSULTAS:ConfigRoutes
  CONSULTAS_CENTRO_COSTO:ConfigRoutes
  CONSULTAS_CUENTAS:ConfigRoutes
  CONSULTAS_LIBRO:ConfigRoutes
  REPORTES:ConfigRoutes
  REPORTES_LIBRO_DIARIO:ConfigRoutes
  REPORTES_LIBRO_DIARIO_SIMPLIFICADO:ConfigRoutes
  REPORTES_LIBRO_DIARIO_RESUMEN:ConfigRoutes
  REPORTES_LIBRO_DIARIO_CONSISTENCIA:ConfigRoutes

  REPORTES_LIBRO_MAYOR:ConfigRoutes

  REPORTES_REGISTRO_COMPRAS:ConfigRoutes
  REPORTES_REGISTRO_COMPRAS_CONSISTENCIA:ConfigRoutes
  REPORTES_REGISTRO_COMPRAS_DOCUMENTO:ConfigRoutes
  REPORTES_REGISTRO_COMPRAS_PROVEEDOR:ConfigRoutes
  REPORTES_REGISTRO_COMPRAS_ASIENTO:ConfigRoutes
  REPORTES_REGISTRO_COMPRAS_DETRACCIONES:ConfigRoutes
  REPORTES_REGISTRO_COMPRAS_GUIAS_INTERNAS:ConfigRoutes
  REPORTES_REGISTRO_COMPRAS_PROYECTO:ConfigRoutes
  REPORTES_REGISTRO_COMPRAS_SIRE:ConfigRoutes

  REPORTES_HONORARIOS:ConfigRoutes
  REPORTES_HONORARIOS_REGISTRO:ConfigRoutes
  REPORTES_HONORARIOS_PROVEEDOR:ConfigRoutes

  REPORTES_BALANCE_COMPROBACION:ConfigRoutes
  REPORTES_BALANCE_COMPROBACION_317:ConfigRoutes
  REPORTES_BALANCE_COMPROBACION_ANUAL:ConfigRoutes
  REPORTES_BALANCE_COMPROBACION_MENSUAL:ConfigRoutes


  REPORTES_MOVIMIENTOS:ConfigRoutes
  REPORTES_MOVIMIENTOS_CUENTA:ConfigRoutes
  REPORTES_MOVIMIENTOS_CENTRO_COSTO:ConfigRoutes
  REPORTES_MOVIMIENTOS_PROYECTO:ConfigRoutes

  REPORTES_TIPO_GASTOS:ConfigRoutes
  REPORTES_TIPO_GASTOS_CENTRO_COSTO:ConfigRoutes
  REPORTES_TIPO_GASTOS_PROYECTO:ConfigRoutes
  REPORTES_TIPO_GASTOS_SUBCENTRO_COSTO:ConfigRoutes
  REPORTES_TIPO_GASTOS_PRESUPUESTADO_EJECUTADO:ConfigRoutes

  REPORTES_ANALITICA_CUENTAS:ConfigRoutes
  REPORTES_SALDOS_CUENTAS:ConfigRoutes

  REPORTES_CAJA_BANCO:ConfigRoutes
  REPORTES_CAJA_BANCO_MOVIMIENTO:ConfigRoutes
  REPORTES_CAJA_BANCO_CUENTA_CORRIENTE:ConfigRoutes
  REPORTES_CAJA_BANCO_FECHA:ConfigRoutes

  REPORTES_GANANCIA_PERDIDA:ConfigRoutes
  REPORTES_INVENTARIO_BALANCE:ConfigRoutes
  REPORTES_INVENTARIO_BALANCE_ESTADO_RESULTADOS:ConfigRoutes
  REPORTES_INVENTARIO_BALANCE_SITUACION_FINANCIERA:ConfigRoutes

  REPORTES_INVENTARIO_IMPRESO:ConfigRoutes
  REPORTES_INVENTARIO_IMPRESO_12:ConfigRoutes
  REPORTES_INVENTARIO_IMPRESO_14:ConfigRoutes
  REPORTES_INVENTARIO_IMPRESO_16:ConfigRoutes
  REPORTES_INVENTARIO_IMPRESO_19:ConfigRoutes
  REPORTES_INVENTARIO_IMPRESO_41:ConfigRoutes
  REPORTES_INVENTARIO_IMPRESO_42:ConfigRoutes
  REPORTES_INVENTARIO_IMPRESO_46:ConfigRoutes
  REPORTES_INVENTARIO_IMPRESO_47:ConfigRoutes

  SOPORTE:ConfigRoutes
  SOPORTE_ASIENTO_VENTA:ConfigRoutes
  SOPORTE_ASIENTO_COSTO_VENTA:ConfigRoutes
  SOPORTE_ESTADO_RESULTADOS:ConfigRoutes
  SOPORTE_SITUACION_FINANCIERA:ConfigRoutes
  SOPORTE_ASIENTO_COBRANZA_TIENDA:ConfigRoutes
  SOPORTE_ASIENTO_CAJA_TIENDA:ConfigRoutes
  SOPORTE_TIPO_CAMBIO_VENTAS:ConfigRoutes
  SOPORTE_REPROCESA_ASIENTO:ConfigRoutes
  SOPORTE_REPROCESA_ASIENTO_TESORERIA:ConfigRoutes
  SOPORTE_REPROCESA_ASIENTO_COMPRAS:ConfigRoutes
  SOPORTE_REPROCESA_ASIENTO_CXC:ConfigRoutes
  SOPORTE_ASIENTO_SALIDA_PRODUCCION:ConfigRoutes
  SOPORTE_ASIENTO_INGRESO_PRODUCCION:ConfigRoutes
}

interface ModuloContabilidad {
  ID: number
  ACCESOS: AccesosContabilidad
}

const pathModulo = '/contabilidad/'

export const MODULO_CONTABILIDAD: ModuloContabilidad = {
    ID: 6,
    ACCESOS: {
      CONFIGURACION: { TITLE: "Configuración", ACCESS: 201, PATH_MODULE: pathModulo, ROUTE: `configuracion`, DESCRI: 'Configuracion del modulo de contabilidad' },
      CONFIGURACION_OPERACIONES: { TITLE: "Operaciones", ACCESS: 201, PATH_MODULE: `${pathModulo}configuracion/`, ROUTE: `operaciones`, DESCRI: 'Configuracion de operaciones' },
      CONFIGURACION_PERIODOS_CONTABLES: { TITLE: "Períodos contables", ACCESS: 201, PATH_MODULE: `${pathModulo}configuracion/`, ROUTE: `periodos-contables`, DESCRI: 'Configuracion de periodos contables' },
      CONFIGURACION_TIPO_ANALITICA: { TITLE: "Tipos de analítica", ACCESS: 201, PATH_MODULE: `${pathModulo}configuracion/`, ROUTE: `tipo-analitica`, DESCRI: 'Configuracion de tipos de analitica' },
      CONFIGURACION_PROYECTOS: { TITLE: "Proyectos", ACCESS: 201, PATH_MODULE: `${pathModulo}configuracion/`, ROUTE: `proyectos`, DESCRI: 'Configuracion de proyectos' },
      CONFIGURACION_CENTRO_COSTO: { TITLE: "Centro de costo", ACCESS: 201, PATH_MODULE: `${pathModulo}configuracion/`, ROUTE: `centro-costo`, DESCRI: 'Configuracion de centro de costo' },
      CONFIGURACION_LIBROS_CONTABLES: { TITLE: "Libros contables", ACCESS: 201, PATH_MODULE: `${pathModulo}configuracion/`, ROUTE: `libros-contables`, DESCRI: 'Configuracion de libros contables' },
      CONFIGURACION_CUENTAS_POR_LIBROS: { TITLE: "Cuentas por libros", ACCESS: 201, PATH_MODULE: `${pathModulo}configuracion/`, ROUTE: `cuentas-por-libros`, DESCRI: 'Configuracion de cuentas por libros' },
      CONFIGURACION_TIPO_DOCUMENTO: { TITLE: "Tipos de documento", ACCESS: 201, PATH_MODULE: `${pathModulo}configuracion/`, ROUTE: `tipo-documento`, DESCRI: 'Configuracion de tipos de documento' },
      CONFIGURACION_MOTIVOS_DESTINO: { TITLE: "Motivos de destino", ACCESS: 201, PATH_MODULE: `${pathModulo}configuracion/`, ROUTE: `motivos-destino`, DESCRI: 'Configuracion de motivos de destino' },
      CONFIGURACION_CHEQUES: { TITLE: "Cheques", ACCESS: 201, PATH_MODULE: `${pathModulo}configuracion/`, ROUTE: `cheques`, DESCRI: 'Configuracion de cheques' },
      CONFIGURACION_UBICACIONES: { TITLE: "Ubicaciones", ACCESS: 201, PATH_MODULE: `${pathModulo}configuracion/`, ROUTE: `ubicaciones`, DESCRI: 'Configuracion de ubicaciones' },
      CONFIGURACION_CIERRE_CONTABLE: { TITLE: "Cierre contable", ACCESS: 201, PATH_MODULE: `${pathModulo}configuracion/`, ROUTE: `cierre-contable`, DESCRI: 'Configuracion de cierre contable' },

      MANTENER_ASIENTO: { TITLE: "Mantener asientos", ACCESS: 202 },
      MANTENER_ASIENTO_REGISTRO: { TITLE: "Registro", ACCESS: 204, PATH_MODULE: pathModulo, ROUTE: `mantener-asiento`, DESCRI: 'Registro mantener asiento' },
      MANTENER_ASIENTO_APERTURA: { TITLE: "Apertura", ACCESS: 204, PATH_MODULE: pathModulo, ROUTE: `apertura/mantener-asiento`, DESCRI: 'Registro asiento apertura' },
      MANTENER_ASIENTO_REGISTRO_NUEVO: { TITLE: "Mantener asientos", ACCESS: 204, PATH_MODULE: pathModulo, ROUTE: `mantener-asiento/nuevo`, DESCRI: 'Registro mantener asiento - Nuevo' },
      MANTENER_ASIENTO_CONSULTA: { TITLE: "Consulta", ACCESS: 203, PATH_MODULE: pathModulo, ROUTE: `consulta/mantener-asiento`, DESCRI: 'Consulta mantener asiento' },
      
      REGISTRO_COMPRAS: { TITLE: "Registro de compras", ACCESS: 205, PATH_MODULE: pathModulo, ROUTE: `registro-compras`, DESCRI: 'Consulta registro de compras' },
      REGISTRO_COMPRAS_REGISTRO: { TITLE: "Contabilización de documentos de proveedor", ACCESS: 205, PATH_MODULE: pathModulo, ROUTE: `registro-compras/nuevo`, DESCRI: 'Registro de compras - Nuevo' },
      
      CAJA_CHICA: { TITLE: "Caja chica", ACCESS: 206, PATH_MODULE: pathModulo, ROUTE: `caja-chica`, DESCRI: 'Consulta caja chica' },
      CAJA_CHICA_REGISTRO: { TITLE: "Registro de caja chica", ACCESS: 206, PATH_MODULE: pathModulo, ROUTE: `caja-chica/nuevo`, DESCRI: 'Registro de caja chica' },
      
      CONCILIACION_BANCARIA: { TITLE: "Conciliación bancaria", ACCESS: 218, PATH_MODULE: pathModulo, ROUTE: `conciliacion-bancaria`, DESCRI: 'Conciliacion bancaria' },
      
      CORRIGE_ASIENTOS: { TITLE: "Corrige datos de asientos", ACCESS: 210, PATH_MODULE: pathModulo, ROUTE: `corrige-asiento`, DESCRI: 'Corrige datos de asientos' },
      
      DIFERENCIA_CAMBIO: { TITLE: "Ajuste por diferencia de cambio", ACCESS: 1001, ROUTE:'ajuste' },
      DIFERENCIA_CAMBIO_CUENTA_ANALISIS: { TITLE: "Por cuenta de análisis", ACCESS: 6100101, PATH_MODULE: `${pathModulo}ajuste/`, ROUTE: `diferencia-cambio-analisis`, DESCRI: 'Ajuste por diferencia de cambio - Por cuenta de analisis' },
      DIFERENCIA_CAMBIO_CUENTA: { TITLE: "Por cuenta", ACCESS: 6100102, PATH_MODULE: `${pathModulo}ajuste/`, ROUTE: `diferencia-cambio-cuenta`, DESCRI: 'Ajuste por diferencia de cambio - Por cuenta' },
      DIFERENCIA_CAMBIO_AJUSTE_REDONDEO: { TITLE: "Ajuste por redondeo", ACCESS: 6100102, PATH_MODULE: `${pathModulo}ajuste/`, ROUTE: `redondeo`, DESCRI: 'Ajuste por diferencia de cambio - Ajuste por redondeo' },

      DOLARIZACION: { TITLE: "Ajuste por dolarización", ACCESS: 6100103, ROUTE:'dolarizacion' },
      DOLARIZACION_SOLES: { TITLE: "Por cuentas en soles (Deprecado) ", ACCESS: 6100103, PATH_MODULE: `${pathModulo}dolarizacion/`, ROUTE: `soles`, DESCRI: 'Ajuste por diferencia de cambio - Por dolarizacion de cuentas en soles' },
      DOLARIZACION_CUENTA: { TITLE: "Por cuenta", ACCESS: 6100103, PATH_MODULE: `${pathModulo}dolarizacion/`, ROUTE: `cuenta`, DESCRI: 'Ajuste por diferencia de cambio - Por dolarizacion por cuenta' },
      DOLARIZACION_CUENTA_ANALISIS: { TITLE: "Por cuenta de análisis", ACCESS: 6100103, PATH_MODULE: `${pathModulo}dolarizacion/`, ROUTE: `cuenta-analisis`, DESCRI: 'Ajuste por diferencia de cambio - Por dolarizacion por cuenta de análisis' },

      ASIENTO_CIERRE: { TITLE: "Asientos de cierre", ACCESS: 215 },
      ASIENTO_CIERRE_ESTANDAR: { TITLE: "Estándar", ACCESS: 215, PATH_MODULE: pathModulo, ROUTE: `generar-asiento-cierre`, DESCRI: 'Generar asiento de cierre estandar' },
      ASIENTO_CIERRE_PERSONALIZADO: { TITLE: "Personalizado", ACCESS: 215, PATH_MODULE: pathModulo, ROUTE: `generar-asiento-cierre-personalizado`, DESCRI: 'Generar asiento de cierre personalizado' },
      
      RETENCIONES: { TITLE: "Retenciones", ACCESS: 209, ROUTE:'retencion' },
      RETENCIONES_CONSULTAS: { TITLE: "Consultas", ACCESS: 6100101, PATH_MODULE: `${pathModulo}retencion/`, ROUTE: `list`, DESCRI: 'Consulta retenciones' },
      RETENCIONES_REGISTRO: { TITLE: "Registro", ACCESS: 6100101, PATH_MODULE: `${pathModulo}retencion/`, ROUTE: `nuevo`, DESCRI: 'Registro retenciones' },
      RETENCIONES_REPORTES: { TITLE: "Reportes", ACCESS: 6100102, PATH_MODULE: `${pathModulo}retencion/`, ROUTE: `reportes`, DESCRI: 'Reporte retenciones' },
      RETENCIONES_REPORTES_PROVEEDOR: { TITLE: "Registro de retenciones por proveedor", ACCESS: 6100102, PATH_MODULE: `${pathModulo}retencion/reportes/`, ROUTE: `proveedor`, DESCRI: 'Reporte retenciones - Por proveedor' },
      RETENCIONES_REPORTES_REGISTRO: { TITLE: "Registro de retenciones", ACCESS: 6100102, PATH_MODULE: `${pathModulo}retencion/reportes/`, ROUTE: `registro`, DESCRI: 'Reporte retenciones - Registros' },
      RETENCIONES_REPORTES_LIBRO: { TITLE: "Formato 4.1: Libro de Retenciones", ACCESS: 6100102, PATH_MODULE: `${pathModulo}retencion/reportes/`, ROUTE: `libro`, DESCRI: 'Reporte retenciones - Formato 4.1 - Libro de retenciones' },
      
      PROVISION_OBLIGACIONES: { TITLE: "Provisión de obligaciones", ACCESS: 223, PATH_MODULE: pathModulo, ROUTE: `provision-obligaciones`, DESCRI: 'Consulta provision de obligaciones' },
      
      CONSULTAS: { TITLE: "Consultas", ACCESS: 1003 },
      CONSULTAS_CENTRO_COSTO: { TITLE: "Por centro de costos", ACCESS: 6100301, PATH_MODULE: pathModulo, ROUTE: `consultas/centro-costo`, DESCRI: 'Consulta por centro de costos - Contabilidad' },
      CONSULTAS_CUENTAS: { TITLE: "Por cuentas", ACCESS: 6100302, PATH_MODULE: pathModulo, ROUTE: `consultas/cuenta`, DESCRI: 'Consultas por cuentas - Contabilidad' },
      CONSULTAS_LIBRO: { TITLE: "Por libro", ACCESS: 6100303, PATH_MODULE: pathModulo, ROUTE: `consultas/libro`, DESCRI: 'Consultas por libro - Contabilidad' },

      // REPORTES
      REPORTES: { TITLE: "Reportes", ACCESS: 1004, ROUTE:'reportes' },
      REPORTES_LIBRO_DIARIO: { TITLE: "Libro diario", ACCESS: 6100401, PATH_MODULE: `${pathModulo}reportes/libro-diario/`, SUBPATH_MODULE:'libro-diario', ROUTE: `principal`, DESCRI: 'Reportes libro diario - Contabilidad' },
      REPORTES_LIBRO_DIARIO_SIMPLIFICADO: { TITLE: "Libro diario simplificado", ACCESS: 6100401, PATH_MODULE: `${pathModulo}reportes/libro-diario/`, ROUTE: `simplificado`, DESCRI: 'Reportes libro diario simplificado - Contabilidad' },
      REPORTES_LIBRO_DIARIO_RESUMEN: { TITLE: "Resumen del libro diario", ACCESS: 6100401, PATH_MODULE: `${pathModulo}reportes/libro-diario/`, ROUTE: `resumen`, DESCRI: 'Reportes libro diario resumen - Contabilidad' },
      REPORTES_LIBRO_DIARIO_CONSISTENCIA: { TITLE: "Consistencia por libro", ACCESS: 6100401, PATH_MODULE: `${pathModulo}reportes/libro-diario/`, ROUTE: `consistencia`, DESCRI: 'Reportes consistencia por libro - Contabilidad' },


      REPORTES_LIBRO_MAYOR: { TITLE: "Libro mayor", ACCESS: 6100402, PATH_MODULE: `${pathModulo}reportes/`, ROUTE: `libro-mayor`, DESCRI: 'Reportes libro mayor - Contabilidad' },
      
      REPORTES_REGISTRO_COMPRAS: { TITLE: "Registro de compras", ACCESS: 6100403, PATH_MODULE: `${pathModulo}reportes/reg-compras/`, SUBPATH_MODULE:'reg-compras', ROUTE: '', DESCRI: 'Reportes registro de compras - Contabilidad' },
      REPORTES_REGISTRO_COMPRAS_CONSISTENCIA: { TITLE: "Consistencia de compras", ACCESS: 6100403, PATH_MODULE: `${pathModulo}reportes/reg-compras/`, ROUTE: `consistencia`, DESCRI: 'Reportes registro de compras (Consistencia) - Contabilidad' },
      REPORTES_REGISTRO_COMPRAS_DOCUMENTO: { TITLE: "Documento", ACCESS: 6100403, PATH_MODULE: `${pathModulo}reportes/reg-compras/`, ROUTE: `documento`, DESCRI: 'Reportes registro de compras por documento - Contabilidad' },
      REPORTES_REGISTRO_COMPRAS_PROVEEDOR: { TITLE: "Proveedor", ACCESS: 6100403, PATH_MODULE: `${pathModulo}reportes/reg-compras/`, ROUTE: `proveedor`, DESCRI: 'Reportes registro de compras por proveedor - Contabilidad' },
      REPORTES_REGISTRO_COMPRAS_ASIENTO: { TITLE: "Asiento", ACCESS: 6100403, PATH_MODULE: `${pathModulo}reportes/reg-compras/`, ROUTE: `asiento`, DESCRI: 'Reportes registro de compras por asiento - Contabilidad' },
      REPORTES_REGISTRO_COMPRAS_DETRACCIONES: { TITLE: "Detracciones", ACCESS: 6100403, PATH_MODULE: `${pathModulo}reportes/reg-compras/`, ROUTE: `detraccion`, DESCRI: 'Reportes registro de compras detracciones - Contabilidad' },
      REPORTES_REGISTRO_COMPRAS_GUIAS_INTERNAS: { TITLE: "Guias internas relacionadas", ACCESS: 6100403, PATH_MODULE: `${pathModulo}reportes/reg-compras/`, ROUTE: `guia-interna`, DESCRI: 'Reportes registro de compras Guias internas relacionadas - Contabilidad' },
      REPORTES_REGISTRO_COMPRAS_PROYECTO: { TITLE: "Proyecto", ACCESS: 6100403, PATH_MODULE: `${pathModulo}reportes/reg-compras/`, ROUTE: `proyecto`, DESCRI: 'Reportes registro de compras por proyecto - Contabilidad' },
      REPORTES_REGISTRO_COMPRAS_SIRE: { TITLE: "Compras SIRE relacionadas", ACCESS: 6100403, PATH_MODULE: `${pathModulo}reportes/reg-compras/`, ROUTE: `sire`, DESCRI: 'Reportes registro de compras SIRE relacionadas - Contabilidad' },
      
      REPORTES_HONORARIOS: { TITLE: "Registro de honorarios", ACCESS: 6100404, PATH_MODULE: `${pathModulo}reportes/honorarios/`, SUBPATH_MODULE:'honorarios', ROUTE: ``, DESCRI: 'Reportes honorarios profesionales - Contabilidad' },
      REPORTES_HONORARIOS_REGISTRO: { TITLE: "Registro de honorarios", ACCESS: 6100404, PATH_MODULE: `${pathModulo}reportes/honorarios/`, ROUTE: `registro`, DESCRI: 'Reportes honorarios profesionales (Registros) - Contabilidad' },
      REPORTES_HONORARIOS_PROVEEDOR: { TITLE: "Honorarios por proveedor", ACCESS: 6100404, PATH_MODULE: `${pathModulo}reportes/honorarios/`, ROUTE: `proveedor`, DESCRI: 'Reportes honorarios profesionales por proveedor - Contabilidad' },
      
        
      REPORTES_BALANCE_COMPROBACION: { TITLE: "Balance de comprobación", ACCESS: 6100405, PATH_MODULE: `${pathModulo}reportes/balance-comprobacion/`, SUBPATH_MODULE:'balance-comprobacion', ROUTE: ``, DESCRI: 'Reportes balance de comprobacion - Contabilidad' },
      REPORTES_BALANCE_COMPROBACION_317: { TITLE: "Formato 3.17", ACCESS: 6100405, PATH_MODULE: `${pathModulo}reportes/balance-comprobacion/`, ROUTE: `317`, DESCRI: 'Reportes balance de comprobacion 3.17 - Contabilidad' },
      REPORTES_BALANCE_COMPROBACION_ANUAL: { TITLE: "Formato anual", ACCESS: 6100405, PATH_MODULE: `${pathModulo}reportes/balance-comprobacion/`, ROUTE: `anual`, DESCRI: 'Reportes balance de comprobacion anual - Contabilidad' },
      REPORTES_BALANCE_COMPROBACION_MENSUAL: { TITLE: "Formato mensual", ACCESS: 6100405, PATH_MODULE: `${pathModulo}reportes/balance-comprobacion/`, ROUTE: `mensual`, DESCRI: 'Reportes balance de comprobacion mensual - Contabilidad' },

      
      REPORTES_MOVIMIENTOS: { TITLE: "Movimientos", ACCESS: 6100406, PATH_MODULE: `${pathModulo}reportes/movimientos/`, SUBPATH_MODULE:'movimientos', ROUTE: ``, DESCRI: 'Reportes movimientos - Contabilidad' },
      REPORTES_MOVIMIENTOS_CUENTA: { TITLE: "Por cuenta", ACCESS: 6100406, PATH_MODULE: `${pathModulo}reportes/movimientos/`, ROUTE: `cuenta`, DESCRI: 'Reportes movimientos por cuenta - Contabilidad' },
      REPORTES_MOVIMIENTOS_CENTRO_COSTO: { TITLE: "Por centro de costo", ACCESS: 6100406, PATH_MODULE: `${pathModulo}reportes/movimientos/`, ROUTE: `centro-costo`, DESCRI: 'Reportes movimientos por centro de costo - Contabilidad' },
      REPORTES_MOVIMIENTOS_PROYECTO: { TITLE: "Por cuenta y proyecto", ACCESS: 6100406, PATH_MODULE: `${pathModulo}reportes/movimientos/`, ROUTE: `cuenta-proyecto`, DESCRI: 'Reportes movimientos por cuenta y proyecto - Contabilidad' },
      
      
      REPORTES_TIPO_GASTOS: { TITLE: "Tipos de gastos", ACCESS: 6100407, PATH_MODULE: `${pathModulo}reportes/tipo-gastos/`, SUBPATH_MODULE:'tipo-gastos', ROUTE: ``, DESCRI: 'Reportes tipos de gastos - Contabilidad' },
      REPORTES_TIPO_GASTOS_CENTRO_COSTO: { TITLE: "Gastos generales por centro de costo", ACCESS: 6100407, PATH_MODULE: `${pathModulo}reportes/tipo-gastos/`, ROUTE: `centro-costo`, DESCRI: 'Reportes tipos de gastos por centro de costo - Contabilidad' },
      REPORTES_TIPO_GASTOS_PROYECTO: { TITLE: "Gastos generales por proyecto", ACCESS: 6100407, PATH_MODULE: `${pathModulo}reportes/tipo-gastos/`, ROUTE: `proyecto`, DESCRI: 'Reportes tipos de gastos por proyecto - Contabilidad' },
      REPORTES_TIPO_GASTOS_SUBCENTRO_COSTO: { TITLE: "Gastos generales por subcentro de costo", ACCESS: 6100407, PATH_MODULE: `${pathModulo}reportes/tipo-gastos/`, ROUTE: `subcentro-costo`, DESCRI: 'Reportes tipos de gastos por subcentro de costo - Contabilidad' },
      REPORTES_TIPO_GASTOS_PRESUPUESTADO_EJECUTADO: { TITLE: "Gastos generales por proyectos Presupuestado vs Ejecutado", ACCESS: 6100407, PATH_MODULE: `${pathModulo}reportes/tipo-gastos/`, ROUTE: `presupuestado-ejecutado`, DESCRI: 'Reportes tipos de gastos por proyecto presupuestado vs ejecutado - Contabilidad' },
      
      REPORTES_ANALITICA_CUENTAS: { TITLE: "Analitica de cuentas", ACCESS: 6100412, PATH_MODULE: `${pathModulo}reportes/`, ROUTE: `analitica-cuentas`, DESCRI: 'Reportes analitica de cuentas - Contabilidad' },
      REPORTES_SALDOS_CUENTAS: { TITLE: "Acumulado anual de saldos por cuenta", ACCESS: 6100408, PATH_MODULE: `${pathModulo}reportes/`, ROUTE: `saldo-cuenta`, DESCRI: 'Reportes acumulado anual de saldos por cuenta - Contabilidad' },
      
      REPORTES_CAJA_BANCO: { TITLE: "Caja y banco", ACCESS: 6100409, PATH_MODULE: `${pathModulo}reportes/caja-bancos/`, SUBPATH_MODULE:'caja-bancos', ROUTE: ``, DESCRI: 'Reportes caja y banco - Contabilidad' },
      REPORTES_CAJA_BANCO_MOVIMIENTO: { TITLE: "Movimiento efectivo", ACCESS: 6100409, PATH_MODULE: `${pathModulo}reportes/caja-bancos/`, ROUTE: `movimiento-efectivo`, DESCRI: 'Reportes caja y banco (Movimiento efectivo) - Contabilidad' },
      REPORTES_CAJA_BANCO_CUENTA_CORRIENTE: { TITLE: "Detalle de la cuenta corriente", ACCESS: 6100409, PATH_MODULE: `${pathModulo}reportes/caja-bancos/`, ROUTE: `cuenta-corriente`, DESCRI: 'Reportes caja y banco (Detalle de la cuenta corriente) - Contabilidad' },
      REPORTES_CAJA_BANCO_FECHA: { TITLE: "Caja y banco por fecha", ACCESS: 6100409, PATH_MODULE: `${pathModulo}reportes/caja-bancos/`, ROUTE: `fecha`, DESCRI: 'Reportes caja y banco por fecha - Contabilidad' },

      
      REPORTES_GANANCIA_PERDIDA: { TITLE: "Tabulado de ganancia y perdida", ACCESS: 6100410, PATH_MODULE: `${pathModulo}reportes/`, ROUTE: `ganancia-perdida`, DESCRI: 'Reportes tabulado de ganancia y perdida - Contabilidad' },
      
      REPORTES_INVENTARIO_BALANCE: { TITLE: "Libro inventario balances", ACCESS: 6100411, PATH_MODULE: `${pathModulo}reportes/libro-inventario-balances/`, SUBPATH_MODULE:'libro-inventario-balances', ROUTE: ``, DESCRI: 'Reportes libro inventario balances - Contabilidad' },
      REPORTES_INVENTARIO_BALANCE_ESTADO_RESULTADOS: { TITLE: "Estado resultados", ACCESS: 6100411, PATH_MODULE: `${pathModulo}reportes/libro-inventario-balances/`, ROUTE: `estado-resultados`, DESCRI: 'Reportes libro inventario balances (Estado resultados) - Contabilidad' },
      REPORTES_INVENTARIO_BALANCE_SITUACION_FINANCIERA: { TITLE: "Estado de situación financiera", ACCESS: 6100411, PATH_MODULE: `${pathModulo}reportes/libro-inventario-balances/`, ROUTE: `situacion-financiera`, DESCRI: 'Reportes libro inventario balances (Estado de situación financiera) - Contabilidad' },

      REPORTES_INVENTARIO_IMPRESO: { TITLE: "Libro inventario impresos", ACCESS: 6100412, PATH_MODULE: `${pathModulo}reportes/libro-inventario-impreso/`, SUBPATH_MODULE:'libro-inventario-impreso', ROUTE: ``, DESCRI: 'Reportes libro inventario impresos - Contabilidad' },
      REPORTES_INVENTARIO_IMPRESO_12: { TITLE: "Formato 3.3: cuenta 12 Clientes", ACCESS: 6100412, PATH_MODULE: `${pathModulo}reportes/libro-inventario-impreso/`, ROUTE: `12`, DESCRI: 'Reportes libro inventario impresos (Cuenta 12 Clientes) - Contabilidad' },
      REPORTES_INVENTARIO_IMPRESO_14: { TITLE: "Formato 3.4: cuenta 14 Accionista (o Socios) y Personal", ACCESS: 6100412, PATH_MODULE: `${pathModulo}reportes/libro-inventario-impreso/`, ROUTE: `14`, DESCRI: 'Reportes libro inventario impresos (Cuenta 14 Accionista o Socios y Personal) - Contabilidad' },
      REPORTES_INVENTARIO_IMPRESO_16: { TITLE: "Formato 3.5: cuenta 16 Por cobrar Diversas", ACCESS: 6100412, PATH_MODULE: `${pathModulo}reportes/libro-inventario-impreso/`, ROUTE: `16`, DESCRI: 'Reportes libro inventario impresos (Cuenta 16 Por cobrar Diversas) - Contabilidad' },
      REPORTES_INVENTARIO_IMPRESO_19: { TITLE: "Formato 3.6: cuenta 19 Provisión para Cuentas de Cobranza Dudosa", ACCESS: 6100412, PATH_MODULE: `${pathModulo}reportes/libro-inventario-impreso/`, ROUTE: `19`, DESCRI: 'Reportes libro inventario impresos (Cuenta 19 Provisión para Cuentas de Cobranza Dudosa) - Contabilidad' },

      REPORTES_INVENTARIO_IMPRESO_41: { TITLE: "Formato 3.11: cuenta 41", ACCESS: 6100412, PATH_MODULE: `${pathModulo}reportes/libro-inventario-impreso/`, ROUTE: `41`, DESCRI: 'Reportes libro inventario impresos (Cuenta 41) - Contabilidad' },
      REPORTES_INVENTARIO_IMPRESO_42: { TITLE: "Formato 3.12: cuenta 42 Proveedores", ACCESS: 6100412, PATH_MODULE: `${pathModulo}reportes/libro-inventario-impreso/`, ROUTE: `42`, DESCRI: 'Reportes libro inventario impresos (Cuenta 42 Proveedores) - Contabilidad' },
      REPORTES_INVENTARIO_IMPRESO_46: { TITLE: "Formato 3.13: cuenta 46 Por pagar A Accionistas y Directores", ACCESS: 6100412, PATH_MODULE: `${pathModulo}reportes/libro-inventario-impreso/`, ROUTE: `46`, DESCRI: 'Reportes libro inventario impresos (Cuenta 46 Por pagar A Accionistas y Directores) - Contabilidad' },
      REPORTES_INVENTARIO_IMPRESO_47: { TITLE: "Formato 3.14: cuenta 47", ACCESS: 6100412, PATH_MODULE: `${pathModulo}reportes/libro-inventario-impreso/`, ROUTE: `47`, DESCRI: 'Reportes libro inventario impresos (Cuenta 47) - Contabilidad' },

      SOPORTE: { TITLE: "Soporte", ACCESS: 202, PATH_MODULE: pathModulo, ROUTE: `soporte`, DESCRI: 'Soporte - Contabilidad' },
      SOPORTE_ASIENTO_VENTA: { TITLE: "Genera asiento de venta", ACCESS: 202, PATH_MODULE: `${pathModulo}soporte/`, ROUTE: `asiento-venta`, DESCRI: 'Soporte (Genera asiento de venta) - Contabilidad' },
      SOPORTE_ASIENTO_COSTO_VENTA: { TITLE: "Genera asiento de costo de venta", ACCESS: 202, PATH_MODULE: `${pathModulo}soporte/`, ROUTE: `asiento-costo-venta`, DESCRI: 'Soporte (Genera asiento de costo de venta) - Contabilidad' },
      SOPORTE_ESTADO_RESULTADOS: { TITLE: "Estado de resultados", ACCESS: 202, PATH_MODULE: `${pathModulo}soporte/`, ROUTE: `estado-resultados`, DESCRI: 'Soporte (Estado de resultados) - Contabilidad' },
      SOPORTE_SITUACION_FINANCIERA: { TITLE: "Estado de situación financiera", ACCESS: 202, PATH_MODULE: `${pathModulo}soporte/`, ROUTE: `situacion-financiera`, DESCRI: 'Soporte (Estado de situación financiera) - Contabilidad' },
      SOPORTE_ASIENTO_COBRANZA_TIENDA: { TITLE: "Genera asientos de planilla de cobranza tienda", ACCESS: 202, PATH_MODULE: `${pathModulo}soporte/`, ROUTE: `asiento-cobranza-tienda`, DESCRI: 'Soporte (Genera asientos de planilla de cobranza tienda) - Contabilidad' },
      SOPORTE_ASIENTO_CAJA_TIENDA: { TITLE: "Genera asientos de caja tienda", ACCESS: 202, PATH_MODULE: `${pathModulo}soporte/`, ROUTE: `asiento-caja-tienda`, DESCRI: 'Soporte (Genera asientos de caja tienda) - Contabilidad' },
      SOPORTE_TIPO_CAMBIO_VENTAS: { TITLE: "Actualiza tipo de cambio de registro de ventas", ACCESS: 202, PATH_MODULE: `${pathModulo}soporte/`, ROUTE: `tipo-cambio-ventas`, DESCRI: 'Soporte (Actualiza tipo de cambio de registro de ventas) - Contabilidad' },
      SOPORTE_REPROCESA_ASIENTO: { TITLE: "Reprocesar asiento", ACCESS: 202, PATH_MODULE: `${pathModulo}soporte/`, ROUTE: `reprocesa-asiento`, DESCRI: 'Soporte (Reprocesar asiento) - Contabilidad' },
      SOPORTE_REPROCESA_ASIENTO_TESORERIA: { TITLE: "Reprocesar asiento tesoreria", ACCESS: 202, PATH_MODULE: `${pathModulo}soporte/`, ROUTE: `reprocesa-asiento-tesoreria`, DESCRI: 'Soporte (Reprocesar asiento tesoreria) - Contabilidad' },
      SOPORTE_REPROCESA_ASIENTO_COMPRAS: { TITLE: "Reprocesar asiento compras", ACCESS: 202, PATH_MODULE: `${pathModulo}soporte/`, ROUTE: `reprocesa-asiento-compras`, DESCRI: 'Soporte (Reprocesar asiento compras) - Contabilidad' },
      SOPORTE_REPROCESA_ASIENTO_CXC: { TITLE: "Reprocesar asiento cuentas por cobrar", ACCESS: 202, PATH_MODULE: `${pathModulo}soporte/`, ROUTE: `reprocesa-asiento-cxc`, DESCRI: 'Soporte (Reprocesar asiento cuentas por cobrar) - Contabilidad' },
      SOPORTE_ASIENTO_SALIDA_PRODUCCION: { TITLE: "Genera asiento por salida/consumo de produccion", ACCESS: 202, PATH_MODULE: `${pathModulo}soporte/`, ROUTE: `asiento-salida-produccion`, DESCRI: 'Soporte (Genera asiento por salida/consumo de produccion) - Contabilidad' },
      SOPORTE_ASIENTO_INGRESO_PRODUCCION: { TITLE: "Genera asiento por ingreso de produccion", ACCESS: 202, PATH_MODULE: `${pathModulo}soporte/`, ROUTE: `asiento-ingreso-produccion`, DESCRI: 'Soporte (Genera asiento por ingreso de produccion) - Contabilidad' }
    }
};

export const MODULO_CONTABILIDAD_BUSQUEDA = Object.entries(MODULO_CONTABILIDAD.ACCESOS).filter(item => item[1].DESCRI != null)