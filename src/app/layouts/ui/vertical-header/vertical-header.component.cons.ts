import { ModalsArchivosService } from "@archivos/shared/data-access/modals-archivos.service";
import { ModalsCxcService } from "@cuentas-cobrar/planilla-shared/data-access/modals-cxc.service";
import { ModalsCxpService } from "@cuentas-pagar/cuenta-por-pagar-shared/data-access/modals-cxp.service";
import { ACCESS_OPTION, accesoTitle } from "@layout/utils/accesos";
import { ModalsComercialLogisticaService } from "@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service";

export const MANTENIMIENTO_HEADER = (service: ModalsArchivosService) => [
    { icon: 'fas fa-user', label: ACCESS_OPTION.TIPO_CAMBIO, title: accesoTitle(ACCESS_OPTION.TIPO_CAMBIO), accion: () => service.openMantenimientoTipoCambio() },
    { icon: 'fas fa-user', label: ACCESS_OPTION.ARTICULO, title: accesoTitle(ACCESS_OPTION.ARTICULO), accion: () => service.openMantenimientoArticulo() },
    { icon: 'fas fa-user', label: ACCESS_OPTION.PROVEEDOR, title: accesoTitle(ACCESS_OPTION.PROVEEDOR), accion: () => service.openMantenimientoProveedor() },
    { icon: 'fas fa-user', label: ACCESS_OPTION.CLIENTE, title: accesoTitle(ACCESS_OPTION.CLIENTE), accion: () => service.openMantenimientoCliente() },
    { icon: 'fas fa-user', label: ACCESS_OPTION.TRANSPORTISTA, title: accesoTitle(ACCESS_OPTION.TRANSPORTISTA), accion: () => service.openMantenimientoTransportista() },
    { icon: 'fas fa-user', label: ACCESS_OPTION.PLAN_CUENTAS, title: accesoTitle(ACCESS_OPTION.PLAN_CUENTAS), accion: () => service.openMantenimientoPlanCuentas() },
    { icon: 'fas fa-user', label: ACCESS_OPTION.SUBCENTRO_COSTO, title: accesoTitle(ACCESS_OPTION.SUBCENTRO_COSTO), accion: () => service.openMantenimientoSubcentroCosto() },
    { icon: 'fas fa-user', label: ACCESS_OPTION.CONTACTOS, title: accesoTitle(ACCESS_OPTION.CONTACTOS), accion: () => service.openMantenimientoContacto() }
]

export const CONSULTAS_HEADER = (service: ModalsArchivosService) => [
    { icon: 'fas fa-book-open', label: ACCESS_OPTION.ARTICULOS, title: accesoTitle(ACCESS_OPTION.ARTICULOS), accion: () => service.openConsultaArticulo() },
    { icon: 'fas fa-book-open', label: ACCESS_OPTION.PROVEEDORES, title: accesoTitle(ACCESS_OPTION.PROVEEDORES), accion: () => service.openConsultaProveedor() },
    { icon: 'fas fa-book-open', label: ACCESS_OPTION.CLIENTES, title: accesoTitle(ACCESS_OPTION.CLIENTES), accion: () => service.openConsultaCliente() }
]

export const MOVIMIENTOS_HEADER = (ctx: any, service_comercial: ModalsComercialLogisticaService, service_cxc: ModalsCxcService, service_cxp:ModalsCxpService) => [
    { icon: 'fas fa-list', label: ACCESS_OPTION.ARTICULOS_ALMACEN, title: accesoTitle(ACCESS_OPTION.ARTICULOS_ALMACEN), accion: () => service_comercial.openConsultaStockAlmacen(true) },
    { icon: 'fas fa-list', label: ACCESS_OPTION.ARTICULOS_ALMACENES, title: accesoTitle(ACCESS_OPTION.ARTICULOS_ALMACENES), accion: () => service_comercial.openConsultaStockAlmacen() },
    { icon: 'fas fa-list', label: ACCESS_OPTION.KARDEX_ARTICULO, title: accesoTitle(ACCESS_OPTION.KARDEX_ARTICULO), accion: () => ctx.openConsultaKardexArticulo() },
    { icon: 'fas fa-list', label: ACCESS_OPTION.ETIQUETAS, title: accesoTitle(ACCESS_OPTION.ETIQUETAS), accion: () => ctx.openConsultaEtiqueta() },
    { icon: 'fas fa-list', label: ACCESS_OPTION.ETIQUETAS_RESUMIDA, title: accesoTitle(ACCESS_OPTION.ETIQUETAS_RESUMIDA), accion: () => ctx.openConsultaEtiquetaResumida() },
    { icon: 'fas fa-list', label: ACCESS_OPTION.ESTADO_CUENTA_CLIENTES, title: accesoTitle(ACCESS_OPTION.ESTADO_CUENTA_CLIENTES), accion: () => service_cxc.openEstadoCuentaCliente() },
    { icon: 'fas fa-list', label: ACCESS_OPTION.ESTADO_CUENTA_PROVEEDORES, title: accesoTitle(ACCESS_OPTION.ESTADO_CUENTA_PROVEEDORES), accion: () => service_cxp.openEstadoCuentaProveedor() },
    { icon: 'fas fa-list', label: ACCESS_OPTION.DOCUMENTOS_COBRAR, title: accesoTitle(ACCESS_OPTION.DOCUMENTOS_COBRAR), accion: () => service_cxc.openDocumentosPendientes() }
]