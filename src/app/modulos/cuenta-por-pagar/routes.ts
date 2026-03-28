import { MODULO_CUENTA_COBRAR } from "@cuentas-cobrar/accesos";
import { RouteInfo } from "../../layouts/utils/vertical-sidebar.metadata";
import { MODULO_CUENTA_PAGAR } from "./accesos";

export const CUENTA_PAGAR_ROUTES: RouteInfo =
{
  path: '',
  title: 'Cuentas por pagar',
  icon: 'fas fa-coins',
  class: 'has-arrow',
  label: '',
  labelClass: '',
  extralink: false,
  submenu: [
    {
      path: '',
      title: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA.TITLE,
      moduloID: MODULO_CUENTA_PAGAR.ID,
      accesoID: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_PAGO.PATH_MODULE}${MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_PAGO.ROUTE}`,
          title: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_PAGO.TITLE,
          moduloID: MODULO_CUENTA_PAGAR.ID,
          accesoID: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_PAGO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_CANJES_REFINACIONES.PATH_MODULE}${MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_CANJES_REFINACIONES.ROUTE}`,
          title: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_CANJES_REFINACIONES.TITLE,
          moduloID: MODULO_CUENTA_PAGAR.ID,
          accesoID: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_CANJES_REFINACIONES.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS.PATH_MODULE}${MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS.ROUTE}`,
          title: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS.TITLE,
          moduloID: MODULO_CUENTA_PAGAR.ID,
          accesoID: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS_CARGOS_ABONOS.PATH_MODULE}${MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS_CARGOS_ABONOS.ROUTE}`,
          title: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS_CARGOS_ABONOS.TITLE,
          moduloID: MODULO_CUENTA_PAGAR.ID,
          accesoID: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS_CARGOS_ABONOS.ACCESS,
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
      title: MODULO_CUENTA_PAGAR.ACCESOS.CONSULTAS.TITLE,
      moduloID: MODULO_CUENTA_PAGAR.ID,
      accesoID: MODULO_CUENTA_PAGAR.ACCESOS.CONSULTAS.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_CUENTA_PAGAR.ACCESOS.CONSULTAS_ESTADO_CUENTA.PATH_MODULE}${MODULO_CUENTA_PAGAR.ACCESOS.CONSULTAS_ESTADO_CUENTA.ROUTE}`,
          title: MODULO_CUENTA_PAGAR.ACCESOS.CONSULTAS_ESTADO_CUENTA.TITLE,
          moduloID: MODULO_CUENTA_PAGAR.ID,
          accesoID: MODULO_CUENTA_PAGAR.ACCESOS.CONSULTAS_ESTADO_CUENTA.ACCESS,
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
      path: MODULO_CUENTA_PAGAR.ACCESOS.REPORTES.PATH_MODULE,
      title: MODULO_CUENTA_PAGAR.ACCESOS.REPORTES.TITLE,
      moduloID: MODULO_CUENTA_PAGAR.ID,
      accesoID: MODULO_CUENTA_PAGAR.ACCESOS.REPORTES.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: '',
      title: MODULO_CUENTA_PAGAR.ACCESOS.SOPORTE.TITLE,
      moduloID: MODULO_CUENTA_PAGAR.ID,
      accesoID: MODULO_CUENTA_PAGAR.ACCESOS.SOPORTE.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_CUENTA_PAGAR.ACCESOS.SOPORTE_ACTUALIZACION_SALDOS_MIGRADOS.PATH_MODULE}${MODULO_CUENTA_PAGAR.ACCESOS.SOPORTE_ACTUALIZACION_SALDOS_MIGRADOS.ROUTE}`,
          title: MODULO_CUENTA_PAGAR.ACCESOS.SOPORTE_ACTUALIZACION_SALDOS_MIGRADOS.TITLE,
          moduloID: MODULO_CUENTA_COBRAR.ID,
          accesoID: MODULO_CUENTA_PAGAR.ACCESOS.SOPORTE_ACTUALIZACION_SALDOS_MIGRADOS.ACCESS,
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