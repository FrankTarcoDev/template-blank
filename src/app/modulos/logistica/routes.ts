import { RouteInfo } from "../../layouts/utils/vertical-sidebar.metadata";
import { MODULO_LOGISTICA } from "./accesos";

export const LOGISTICA_ROUTES: RouteInfo =
{
  path: '',
  title: 'Logística',
  icon: 'fas fa-truck',
  class: 'has-arrow',
  label: '',
  labelClass: '',
  extralink: false,
  submenu: [
    {
      path: `${MODULO_LOGISTICA.ACCESOS.REQ_COMPRA.PATH_MODULE}${MODULO_LOGISTICA.ACCESOS.REQ_COMPRA.ROUTE}`,
      title: MODULO_LOGISTICA.ACCESOS.REQ_COMPRA.TITLE,
      moduloID: MODULO_LOGISTICA.ID,
      accesoID: MODULO_LOGISTICA.ACCESOS.REQ_COMPRA.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_LOGISTICA.ACCESOS.ORDEN_COMPRA.PATH_MODULE}${MODULO_LOGISTICA.ACCESOS.ORDEN_COMPRA.ROUTE}`,
      title: MODULO_LOGISTICA.ACCESOS.ORDEN_COMPRA.TITLE,
      moduloID: MODULO_LOGISTICA.ID,
      accesoID: MODULO_LOGISTICA.ACCESOS.ORDEN_COMPRA.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_LOGISTICA.ACCESOS.GUIA_INTERNA.PATH_MODULE}${MODULO_LOGISTICA.ACCESOS.GUIA_INTERNA.ROUTE}`,
      title: MODULO_LOGISTICA.ACCESOS.GUIA_INTERNA.TITLE,
      moduloID: MODULO_LOGISTICA.ID,
      accesoID: MODULO_LOGISTICA.ACCESOS.GUIA_INTERNA.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_LOGISTICA.ACCESOS.GUIA_DESPACHO.PATH_MODULE}${MODULO_LOGISTICA.ACCESOS.GUIA_DESPACHO.ROUTE}`,
      title: MODULO_LOGISTICA.ACCESOS.GUIA_DESPACHO.TITLE,
      moduloID: MODULO_LOGISTICA.ID,
      accesoID: MODULO_LOGISTICA.ACCESOS.GUIA_DESPACHO.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_LOGISTICA.ACCESOS.GUIA_INTERNA_SERVICIOS.PATH_MODULE}${MODULO_LOGISTICA.ACCESOS.GUIA_INTERNA_SERVICIOS.ROUTE}`,
      title: MODULO_LOGISTICA.ACCESOS.GUIA_INTERNA_SERVICIOS.TITLE,
      moduloID: MODULO_LOGISTICA.ID,
      accesoID: MODULO_LOGISTICA.ACCESOS.GUIA_INTERNA_SERVICIOS.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_LOGISTICA.ACCESOS.GUIA_REMISION_INGRESO.PATH_MODULE}${MODULO_LOGISTICA.ACCESOS.GUIA_REMISION_INGRESO.ROUTE}`,
      title: MODULO_LOGISTICA.ACCESOS.GUIA_REMISION_INGRESO.TITLE,
      moduloID: MODULO_LOGISTICA.ID,
      accesoID: MODULO_LOGISTICA.ACCESOS.GUIA_REMISION_INGRESO.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_LOGISTICA.ACCESOS.REPORTES.PATH_MODULE}${MODULO_LOGISTICA.ACCESOS.REPORTES.ROUTE}`,
      title: MODULO_LOGISTICA.ACCESOS.REPORTES.TITLE,
      moduloID: MODULO_LOGISTICA.ID,
      accesoID: MODULO_LOGISTICA.ACCESOS.REPORTES.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_LOGISTICA.ACCESOS.TOMA_INVENTARIO.PATH_MODULE}${MODULO_LOGISTICA.ACCESOS.TOMA_INVENTARIO.ROUTE}`,
      title: MODULO_LOGISTICA.ACCESOS.TOMA_INVENTARIO.TITLE,
      moduloID: MODULO_LOGISTICA.ID,
      accesoID: MODULO_LOGISTICA.ACCESOS.TOMA_INVENTARIO.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_LOGISTICA.ACCESOS.INVENTARIO_APERTURA.PATH_MODULE}${MODULO_LOGISTICA.ACCESOS.INVENTARIO_APERTURA.ROUTE}`,
          title: MODULO_LOGISTICA.ACCESOS.INVENTARIO_APERTURA.TITLE,
          moduloID: MODULO_LOGISTICA.ID,
          accesoID: MODULO_LOGISTICA.ACCESOS.INVENTARIO_APERTURA.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_LOGISTICA.ACCESOS.INVENTARIO_MENSUAL.PATH_MODULE}${MODULO_LOGISTICA.ACCESOS.INVENTARIO_MENSUAL.ROUTE}`,
          title: MODULO_LOGISTICA.ACCESOS.INVENTARIO_MENSUAL.TITLE,
          moduloID: MODULO_LOGISTICA.ID,
          accesoID: MODULO_LOGISTICA.ACCESOS.INVENTARIO_MENSUAL.ACCESS,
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
      path: `${MODULO_LOGISTICA.ACCESOS.SOPORTE.PATH_MODULE}${MODULO_LOGISTICA.ACCESOS.SOPORTE.ROUTE}`,
      title: MODULO_LOGISTICA.ACCESOS.SOPORTE.TITLE,
      moduloID: MODULO_LOGISTICA.ID,
      accesoID: MODULO_LOGISTICA.ACCESOS.SOPORTE.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_LOGISTICA.ACCESOS.PROCESOS.PATH_MODULE}${MODULO_LOGISTICA.ACCESOS.PROCESOS.ROUTE}`,
          title: MODULO_LOGISTICA.ACCESOS.PROCESOS.TITLE,
          moduloID: MODULO_LOGISTICA.ID,
          accesoID: MODULO_LOGISTICA.ACCESOS.SOPORTE.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },

        {
          path: `${MODULO_LOGISTICA.ACCESOS.ACTUALIZACION_MANUAL_COSTOS.PATH_MODULE}${MODULO_LOGISTICA.ACCESOS.ACTUALIZACION_MANUAL_COSTOS.ROUTE}`,
          title: MODULO_LOGISTICA.ACCESOS.ACTUALIZACION_MANUAL_COSTOS.TITLE,
          moduloID: MODULO_LOGISTICA.ID,
          accesoID: MODULO_LOGISTICA.ACCESOS.ACTUALIZACION_MANUAL_COSTOS.ACCESS,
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