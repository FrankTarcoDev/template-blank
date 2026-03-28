import { RouteInfo } from "../../layouts/utils/vertical-sidebar.metadata";
import { MODULO_CONTABILIDAD } from "./accesos";

export const CONTABILIDAD_ROUTES: RouteInfo =
{
  path: '',
  title: 'Contabilidad',
  icon: 'fas fa-book-open',
  class: 'has-arrow',
  label: '',
  labelClass: '',
  extralink: false,
  submenu: [
    {
      path: MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION.PATH_MODULE + MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION.ROUTE,
      title: 'Configuración',
      moduloID: 6,
      accesoID: 1000,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: '',
      title: MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO.TITLE,
      moduloID: MODULO_CONTABILIDAD.ID,
      accesoID: MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_APERTURA.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_APERTURA.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_APERTURA.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_APERTURA.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_REGISTRO.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_REGISTRO.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_REGISTRO.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_REGISTRO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },

        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_CONSULTA.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_CONSULTA.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_CONSULTA.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_CONSULTA.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        }
      ]
    },
    {
      path: `${MODULO_CONTABILIDAD.ACCESOS.REGISTRO_COMPRAS.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REGISTRO_COMPRAS.ROUTE}`,
      title: MODULO_CONTABILIDAD.ACCESOS.REGISTRO_COMPRAS.TITLE,
      moduloID: MODULO_CONTABILIDAD.ID,
      accesoID: MODULO_CONTABILIDAD.ACCESOS.REGISTRO_COMPRAS.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_CONTABILIDAD.ACCESOS.CAJA_CHICA.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.CAJA_CHICA.ROUTE}`,
      title: MODULO_CONTABILIDAD.ACCESOS.CAJA_CHICA.TITLE,
      moduloID: MODULO_CONTABILIDAD.ID,
      accesoID: MODULO_CONTABILIDAD.ACCESOS.CAJA_CHICA.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_CONTABILIDAD.ACCESOS.CONCILIACION_BANCARIA.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.CONCILIACION_BANCARIA.ROUTE}`,
      title: MODULO_CONTABILIDAD.ACCESOS.CONCILIACION_BANCARIA.TITLE,
      moduloID: MODULO_CONTABILIDAD.ID,
      accesoID: MODULO_CONTABILIDAD.ACCESOS.CONCILIACION_BANCARIA.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_CONTABILIDAD.ACCESOS.CORRIGE_ASIENTOS.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.CORRIGE_ASIENTOS.ROUTE}`,
      title: MODULO_CONTABILIDAD.ACCESOS.CORRIGE_ASIENTOS.TITLE,
      moduloID: MODULO_CONTABILIDAD.ID,
      accesoID: MODULO_CONTABILIDAD.ACCESOS.CORRIGE_ASIENTOS.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: '',
      title: MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO.TITLE,
      moduloID: MODULO_CONTABILIDAD.ID,
      accesoID: MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_CUENTA_ANALISIS.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_CUENTA_ANALISIS.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_CUENTA_ANALISIS.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_CUENTA_ANALISIS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_CUENTA.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_CUENTA.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_CUENTA.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_CUENTA.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_AJUSTE_REDONDEO.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_AJUSTE_REDONDEO.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_AJUSTE_REDONDEO.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_AJUSTE_REDONDEO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
      ]
    },

    {
      path: '',
      title: MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION.TITLE,
      moduloID: MODULO_CONTABILIDAD.ID,
      accesoID: MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_CUENTA.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_CUENTA.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_CUENTA.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_CUENTA.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_CUENTA_ANALISIS.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_CUENTA_ANALISIS.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_CUENTA_ANALISIS.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_CUENTA_ANALISIS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_SOLES.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_SOLES.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_SOLES.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_SOLES.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
      ]
    },

    {
      path: '',
      title: MODULO_CONTABILIDAD.ACCESOS.ASIENTO_CIERRE.TITLE,
      moduloID: MODULO_CONTABILIDAD.ID,
      accesoID: MODULO_CONTABILIDAD.ACCESOS.ASIENTO_CIERRE.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.ASIENTO_CIERRE_ESTANDAR.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.ASIENTO_CIERRE_ESTANDAR.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.ASIENTO_CIERRE_ESTANDAR.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.ASIENTO_CIERRE_ESTANDAR.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.ASIENTO_CIERRE_PERSONALIZADO.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.ASIENTO_CIERRE_PERSONALIZADO.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.ASIENTO_CIERRE_PERSONALIZADO.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.ASIENTO_CIERRE_PERSONALIZADO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        }
      ]
    },
    {
      path: '',
      title: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES.TITLE,
      moduloID: MODULO_CONTABILIDAD.ID,
      accesoID: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_CONSULTAS.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_CONSULTAS.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_CONSULTAS.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_CONSULTAS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        }
      ]
    },
    {
      path: `${MODULO_CONTABILIDAD.ACCESOS.PROVISION_OBLIGACIONES.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.PROVISION_OBLIGACIONES.ROUTE}`,
      title: MODULO_CONTABILIDAD.ACCESOS.PROVISION_OBLIGACIONES.TITLE,
      moduloID: MODULO_CONTABILIDAD.ID,
      accesoID: MODULO_CONTABILIDAD.ACCESOS.PROVISION_OBLIGACIONES.ACCESS,
      icon: 'mdi mdi-adjust',
      extralink: false,
      class: '',
      submenu: []
    },
    {
      path: '',
      title: MODULO_CONTABILIDAD.ACCESOS.CONSULTAS.TITLE,
      moduloID: MODULO_CONTABILIDAD.ID,
      accesoID: MODULO_CONTABILIDAD.ACCESOS.CONSULTAS.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.CONSULTAS_CENTRO_COSTO.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.CONSULTAS_CENTRO_COSTO.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.CONSULTAS_CENTRO_COSTO.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.CONSULTAS_CENTRO_COSTO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },

        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.CONSULTAS_CUENTAS.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.CONSULTAS_CUENTAS.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.CONSULTAS_CUENTAS.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.CONSULTAS_CUENTAS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.CONSULTAS_LIBRO.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.CONSULTAS_LIBRO.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.CONSULTAS_LIBRO.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.CONSULTAS_LIBRO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
      ]
    },
    {
      path: '',
      title: MODULO_CONTABILIDAD.ACCESOS.REPORTES.TITLE,
      moduloID: MODULO_CONTABILIDAD.ID,
      accesoID: MODULO_CONTABILIDAD.ACCESOS.REPORTES.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_DIARIO.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_DIARIO.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_DIARIO.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_DIARIO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_MAYOR.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_MAYOR.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_MAYOR.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_MAYOR.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.REPORTES_HONORARIOS.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REPORTES_HONORARIOS.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_HONORARIOS.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.REPORTES_HONORARIOS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.REPORTES_BALANCE_COMPROBACION.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REPORTES_BALANCE_COMPROBACION.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_BALANCE_COMPROBACION.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.REPORTES_BALANCE_COMPROBACION.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.REPORTES_MOVIMIENTOS.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REPORTES_MOVIMIENTOS.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_MOVIMIENTOS.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.REPORTES_MOVIMIENTOS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.REPORTES_TIPO_GASTOS.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REPORTES_TIPO_GASTOS.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_TIPO_GASTOS.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.REPORTES_TIPO_GASTOS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.REPORTES_ANALITICA_CUENTAS.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REPORTES_ANALITICA_CUENTAS.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_ANALITICA_CUENTAS.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.REPORTES_ANALITICA_CUENTAS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.REPORTES_SALDOS_CUENTAS.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REPORTES_SALDOS_CUENTAS.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_SALDOS_CUENTAS.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.REPORTES_SALDOS_CUENTAS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.REPORTES_CAJA_BANCO.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REPORTES_CAJA_BANCO.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_CAJA_BANCO.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.REPORTES_CAJA_BANCO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.REPORTES_GANANCIA_PERDIDA.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REPORTES_GANANCIA_PERDIDA.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_GANANCIA_PERDIDA.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.REPORTES_GANANCIA_PERDIDA.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_BALANCE.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_BALANCE.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_BALANCE.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_BALANCE.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO.ROUTE}`,
          title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO.TITLE,
          moduloID: MODULO_CONTABILIDAD.ID,
          accesoID: MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        }
      ]
    },
    {
      path: `${MODULO_CONTABILIDAD.ACCESOS.SOPORTE.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.SOPORTE.ROUTE}`,
      title: MODULO_CONTABILIDAD.ACCESOS.SOPORTE.TITLE,
      moduloID: MODULO_CONTABILIDAD.ID,
      accesoID: MODULO_CONTABILIDAD.ACCESOS.SOPORTE.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    }
  ]
}
