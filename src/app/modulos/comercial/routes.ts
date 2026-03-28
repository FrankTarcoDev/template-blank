import { RouteInfo } from "../../layouts/utils/vertical-sidebar.metadata";
import { MODULO_COMERCIAL } from "./accesos";

export const COMERCIAL_ROUTES: RouteInfo =
{
  path: '',
  title: 'Comercial',
  icon: 'fas fa-shopping-cart',
  class: 'has-arrow',
  label: '',
  labelClass: '',
  extralink: false,
  submenu: [
    {
      path: `${MODULO_COMERCIAL.ACCESOS.COTIZACION.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.COTIZACION.ROUTE}`,
      title: MODULO_COMERCIAL.ACCESOS.COTIZACION.TITLE,
      moduloID: MODULO_COMERCIAL.ID,
      accesoID: MODULO_COMERCIAL.ACCESOS.COTIZACION.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_COMERCIAL.ACCESOS.COTIZACION_PRODUCCION.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.COTIZACION_PRODUCCION.ROUTE}`,
      title: MODULO_COMERCIAL.ACCESOS.COTIZACION_PRODUCCION.TITLE,
      moduloID: MODULO_COMERCIAL.ID,
      accesoID: MODULO_COMERCIAL.ACCESOS.COTIZACION_PRODUCCION.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_COMERCIAL.ACCESOS.ORDEN_PEDIDO.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.ORDEN_PEDIDO.ROUTE}`,
      title: MODULO_COMERCIAL.ACCESOS.ORDEN_PEDIDO.TITLE,
      moduloID: MODULO_COMERCIAL.ID,
      accesoID: MODULO_COMERCIAL.ACCESOS.ORDEN_PEDIDO.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_COMERCIAL.ACCESOS.ORDEN_PEDIDO_PRODUCCION.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.ORDEN_PEDIDO_PRODUCCION.ROUTE}`,
      title: MODULO_COMERCIAL.ACCESOS.ORDEN_PEDIDO_PRODUCCION.TITLE,
      moduloID: MODULO_COMERCIAL.ID,
      accesoID: MODULO_COMERCIAL.ACCESOS.ORDEN_PEDIDO_PRODUCCION.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_COMERCIAL.ACCESOS.GUIA_REMISION.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.GUIA_REMISION.ROUTE}`,
      title: MODULO_COMERCIAL.ACCESOS.GUIA_REMISION.TITLE,
      moduloID: MODULO_COMERCIAL.ID,
      accesoID: MODULO_COMERCIAL.ACCESOS.GUIA_REMISION.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_COMERCIAL.ACCESOS.COMPROBANTE_VENTA.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.COMPROBANTE_VENTA.ROUTE}`,
      title: MODULO_COMERCIAL.ACCESOS.COMPROBANTE_VENTA.TITLE,
      moduloID: MODULO_COMERCIAL.ID,
      accesoID: MODULO_COMERCIAL.ACCESOS.COMPROBANTE_VENTA.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: `${MODULO_COMERCIAL.ACCESOS.COMPROBANTE_DEVOLUCION_RECARGO.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.COMPROBANTE_DEVOLUCION_RECARGO.ROUTE}`,
      title: MODULO_COMERCIAL.ACCESOS.COMPROBANTE_DEVOLUCION_RECARGO.TITLE,
      moduloID: MODULO_COMERCIAL.ID,
      accesoID: MODULO_COMERCIAL.ACCESOS.COMPROBANTE_DEVOLUCION_RECARGO.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: '',
      title: MODULO_COMERCIAL.ACCESOS.PERCEPCIONES.TITLE,
      moduloID: MODULO_COMERCIAL.ID,
      accesoID: MODULO_COMERCIAL.ACCESOS.PERCEPCIONES.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_COMERCIAL.ACCESOS.CONSULTA_PERCEPCION.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.CONSULTA_PERCEPCION.ROUTE}`,
          title: MODULO_COMERCIAL.ACCESOS.CONSULTA_PERCEPCION.TITLE,
          moduloID: MODULO_COMERCIAL.ID,
          accesoID: MODULO_COMERCIAL.ACCESOS.CONSULTA_PERCEPCION.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_COMERCIAL.ACCESOS.PERCEPCIONES_REPORTES.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.PERCEPCIONES_REPORTES.ROUTE}`,
          title: MODULO_COMERCIAL.ACCESOS.PERCEPCIONES_REPORTES.TITLE,
          moduloID: MODULO_COMERCIAL.ID,
          accesoID: MODULO_COMERCIAL.ACCESOS.PERCEPCIONES_REPORTES.ACCESS,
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
      path: `${MODULO_COMERCIAL.ACCESOS.ORDEN_DEVOLUCION.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.ORDEN_DEVOLUCION.ROUTE}`,
      title: MODULO_COMERCIAL.ACCESOS.ORDEN_DEVOLUCION.TITLE,
      moduloID: MODULO_COMERCIAL.ID,
      accesoID: MODULO_COMERCIAL.ACCESOS.ORDEN_DEVOLUCION.ACCESS,
      icon: 'mdi mdi-adjust',
      class: '',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: '',
      title: MODULO_COMERCIAL.ACCESOS.CONSULTAS.TITLE,
      moduloID: MODULO_COMERCIAL.ID,
      accesoID: MODULO_COMERCIAL.ACCESOS.CONSULTAS.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_COMERCIAL.ACCESOS.COMUNICACION_BAJA.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.COMUNICACION_BAJA.ROUTE}`,
          title: MODULO_COMERCIAL.ACCESOS.COMUNICACION_BAJA.TITLE,
          moduloID: MODULO_COMERCIAL.ID,
          accesoID: MODULO_COMERCIAL.ACCESOS.COMUNICACION_BAJA.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_COMERCIAL.ACCESOS.RESUMEN_DIARIO.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.RESUMEN_DIARIO.ROUTE}`,
          title: MODULO_COMERCIAL.ACCESOS.RESUMEN_DIARIO.TITLE,
          moduloID: MODULO_COMERCIAL.ID,
          accesoID: MODULO_COMERCIAL.ACCESOS.RESUMEN_DIARIO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_COMERCIAL.ACCESOS.CPE_ANTICIPO_CLIENTE.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.CPE_ANTICIPO_CLIENTE.ROUTE}`,
          title: MODULO_COMERCIAL.ACCESOS.CPE_ANTICIPO_CLIENTE.TITLE,
          moduloID: MODULO_COMERCIAL.ID,
          accesoID: MODULO_COMERCIAL.ACCESOS.CPE_ANTICIPO_CLIENTE.ACCESS,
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
      path: `${MODULO_COMERCIAL.ACCESOS.REPORTES_COMERCIAL_GENERAL.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.REPORTES_COMERCIAL_GENERAL.ROUTE}`,
      title: `${MODULO_COMERCIAL.ACCESOS.REPORTES_COMERCIAL_GENERAL.TITLE}`,
      moduloID: MODULO_COMERCIAL.ID,
      accesoID: MODULO_COMERCIAL.ACCESOS.REPORTES_COMERCIAL_GENERAL.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: []
    },
    {
      path: '',
      title: 'Soporte',
      moduloID: MODULO_COMERCIAL.ID,
      accesoID: 1001,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        {
          path: `${MODULO_COMERCIAL.ACCESOS.COMPROBANTE_VENTA_EXTEMPORANEO_REGISTRO.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.COMPROBANTE_VENTA_EXTEMPORANEO_REGISTRO.ROUTE}`,
          title: MODULO_COMERCIAL.ACCESOS.COMPROBANTE_VENTA_EXTEMPORANEO_REGISTRO.TITLE,
          moduloID: MODULO_COMERCIAL.ID,
          accesoID: MODULO_COMERCIAL.ACCESOS.COMPROBANTE_VENTA_EXTEMPORANEO_REGISTRO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_COMERCIAL.ACCESOS.ACTIVAR_DOCUMENTOS_ANULADOS.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.ACTIVAR_DOCUMENTOS_ANULADOS.ROUTE}`,
          title: MODULO_COMERCIAL.ACCESOS.ACTIVAR_DOCUMENTOS_ANULADOS.TITLE,
          moduloID: MODULO_COMERCIAL.ID,
          accesoID: MODULO_COMERCIAL.ACCESOS.ACTIVAR_DOCUMENTOS_ANULADOS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_COMERCIAL.ACCESOS.DESBLOQUEAR_DOCUMENTOS.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.DESBLOQUEAR_DOCUMENTOS.ROUTE}`,
          title: MODULO_COMERCIAL.ACCESOS.DESBLOQUEAR_DOCUMENTOS.TITLE,
          moduloID: MODULO_COMERCIAL.ID,
          accesoID: MODULO_COMERCIAL.ACCESOS.DESBLOQUEAR_DOCUMENTOS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_COMERCIAL.ACCESOS.ACTIVAR_DOCUMENTOS_ANULADOS.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.ACTIVAR_DOCUMENTOS_ANULADOS.ROUTE}`,
          title: MODULO_COMERCIAL.ACCESOS.ACTIVAR_DOCUMENTOS_ANULADOS.TITLE,
          moduloID: MODULO_COMERCIAL.ID,
          accesoID: MODULO_COMERCIAL.ACCESOS.ACTIVAR_DOCUMENTOS_ANULADOS.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_COMERCIAL.ACCESOS.GUIA_REMISION_EXTEMPORANEO_REGISTRO.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.GUIA_REMISION_EXTEMPORANEO_REGISTRO.ROUTE}`,
          title: MODULO_COMERCIAL.ACCESOS.GUIA_REMISION_EXTEMPORANEO_REGISTRO.TITLE,
          moduloID: MODULO_COMERCIAL.ID,
          accesoID: MODULO_COMERCIAL.ACCESOS.GUIA_REMISION_EXTEMPORANEO_REGISTRO.ACCESS,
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
      title: MODULO_COMERCIAL.ACCESOS.COMISIONES.TITLE,
      moduloID: MODULO_COMERCIAL.ID,
      accesoID: MODULO_COMERCIAL.ACCESOS.COMISIONES.ACCESS,
      icon: 'mdi mdi-adjust',
      class: 'has-arrow',
      label: '',
      labelClass: '',
      extralink: false,
      submenu: [
        // {
        //   path: '',
        //   title: 'Dashboard',
        //   moduloID: MODULO_COMERCIAL.ID,
        //   accesoID: 201,
        //   icon: '',
        //   class: '',
        //   label: '',
        //   labelClass: '',
        //   extralink: false,
        //   submenu: []
        // },
        {
          path: `${MODULO_COMERCIAL.ACCESOS.MANTENIMIENTO.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.MANTENIMIENTO.ROUTE}`,
          title: MODULO_COMERCIAL.ACCESOS.MANTENIMIENTO.TITLE,
          moduloID: MODULO_COMERCIAL.ID,
          accesoID: MODULO_COMERCIAL.ACCESOS.MANTENIMIENTO.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        },
        {
          path: `${MODULO_COMERCIAL.ACCESOS.REPORTES_COMISIONES.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.REPORTES_COMISIONES.ROUTE}`,
          title: MODULO_COMERCIAL.ACCESOS.REPORTES_COMISIONES.TITLE,
          moduloID: MODULO_COMERCIAL.ID,
          accesoID: MODULO_COMERCIAL.ACCESOS.REPORTES_COMISIONES.ACCESS,
          icon: '',
          class: '',
          label: '',
          labelClass: '',
          extralink: false,
          submenu: []
        }
      ]
    },
  ]
}