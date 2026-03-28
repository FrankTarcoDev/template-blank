import { RouteInfo } from "../../layouts/utils/vertical-sidebar.metadata";
import { MODULO_CUENTA_COBRAR } from "./accesos";

export const CUENTA_COBRAR_ROUTES: RouteInfo =
{
  path: '',
  title: 'Cuentas por cobrar',
  icon: 'fas fa-coins',
  class: 'has-arrow',
  label: '',
  labelClass: '',
  extralink: false,
  submenu: [
    {
      path: '',
      title: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA.TITLE,
      moduloID: MODULO_CUENTA_COBRAR.ID,
      accesoID: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_COBRANZA.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_COBRANZA.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_COBRANZA.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_COBRANZA.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_CANJES_REFINACIONES.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_CANJES_REFINACIONES.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_CANJES_REFINACIONES.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_CANJES_REFINACIONES.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_EXTORNOS_COBRANZA.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_EXTORNOS_COBRANZA.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_EXTORNOS_COBRANZA.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_EXTORNOS_COBRANZA.ACCESS,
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
      title: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS.TITLE,
      moduloID: MODULO_CUENTA_COBRAR.ID,
      accesoID: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_ENVIO_DOCUMENTO_BANCO.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_ENVIO_DOCUMENTO_BANCO.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_ENVIO_DOCUMENTO_BANCO.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_ENVIO_DOCUMENTO_BANCO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_INGRESO_BANCO.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_INGRESO_BANCO.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_INGRESO_BANCO.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_INGRESO_BANCO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_RETIRO_BANCO.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_RETIRO_BANCO.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_RETIRO_BANCO.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_RETIRO_BANCO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_PROTESTO.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_PROTESTO.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_PROTESTO.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_PROTESTO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_CANCELACION_DESCUENTO.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_CANCELACION_DESCUENTO.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_CANCELACION_DESCUENTO.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_CANCELACION_DESCUENTO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_CARGO_DOCUMENTO.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_CARGO_DOCUMENTO.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_CARGO_DOCUMENTO.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_CARGO_DOCUMENTO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_RENOVACION.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_RENOVACION.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_RENOVACION.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_RENOVACION.ACCESS,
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
      title: MODULO_CUENTA_COBRAR.ACCESOS.CONSULTAS.TITLE,
      moduloID: MODULO_CUENTA_COBRAR.ID,
      accesoID: MODULO_CUENTA_COBRAR.ACCESOS.CONSULTAS.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.CONSULTAS_ESTADO_CUENTA.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.CONSULTAS_ESTADO_CUENTA.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.CONSULTAS_ESTADO_CUENTA.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.CONSULTAS_ESTADO_CUENTA.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.CONSULTAS_DOCUMENTOS.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.CONSULTAS_DOCUMENTOS.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.CONSULTAS_DOCUMENTOS.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.CONSULTAS_DOCUMENTOS.ACCESS,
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
      path: MODULO_CUENTA_COBRAR.ACCESOS.REPORTES.PATH_MODULE,
      title: MODULO_CUENTA_COBRAR.ACCESOS.REPORTES.TITLE,
      moduloID: MODULO_CUENTA_COBRAR.ID,
      accesoID: MODULO_CUENTA_COBRAR.ACCESOS.REPORTES.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu:[]
    },
    {
      path: '',
      title: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE.TITLE,
      moduloID: MODULO_CUENTA_COBRAR.ID,
      accesoID: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [

        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_ACTUALIZACION_NUMEROS_UNICOS_LETRA.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_ACTUALIZACION_NUMEROS_UNICOS_LETRA.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_ACTUALIZACION_NUMEROS_UNICOS_LETRA.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_ACTUALIZACION_NUMEROS_UNICOS_LETRA.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_ACTUALIZACION_NUMEROS_UNICOS_MASIVO.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_ACTUALIZACION_NUMEROS_UNICOS_MASIVO.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_ACTUALIZACION_NUMEROS_UNICOS_MASIVO.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_ACTUALIZACION_NUMEROS_UNICOS_MASIVO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },

        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_ACTUALIZACION_SALDOS_MIGRADOS.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_ACTUALIZACION_SALDOS_MIGRADOS.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_ACTUALIZACION_SALDOS_MIGRADOS.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_ACTUALIZACION_SALDOS_MIGRADOS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },

        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_CAMBIO_UBICACION.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_CAMBIO_UBICACION.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_CAMBIO_UBICACION.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_CAMBIO_UBICACION.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_AVISO_VENCIMIENTO.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_AVISO_VENCIMIENTO.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_AVISO_VENCIMIENTO.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_AVISO_VENCIMIENTO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_CAMBIO_DOCUMENTO.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_CAMBIO_DOCUMENTO.ROUTE}`,
          title: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_CAMBIO_DOCUMENTO.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_CAMBIO_DOCUMENTO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        }
      ]
    }
  ]
}