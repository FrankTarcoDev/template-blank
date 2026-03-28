import { Routes } from "@angular/router";
import { MODULO_COMERCIAL } from "./accesos";

export default [
    {
        path: MODULO_COMERCIAL.ACCESOS.COTIZACION.ROUTE,
        loadComponent: () => import('./cotizacion/features/list-cotizacion/list-cotizacion.component').then(c => c.ListCotizacionComponent),
        data: { type: 'cotizacion' }
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.COTIZACION_REGISTRO.ROUTE,
        loadComponent: () => import('./cotizacion/features/register-cotizacion/register-cotizacion.component').then(c => c.RegisterCotizacionComponent)
    },
    {
        path: 'cotizacion/modificar',
        loadComponent: () => import('./cotizacion/features/register-cotizacion/register-cotizacion.component').then(c => c.RegisterCotizacionComponent)
    },

    {
        path: MODULO_COMERCIAL.ACCESOS.COTIZACION_PRODUCCION.ROUTE,
        loadComponent: () => import('./cotizacion/features/list-cotizacion/list-cotizacion.component').then(c => c.ListCotizacionComponent),
        data: { type: 'cotizacion-produccion' }
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.COTIZACION_PRODUCCION_REGISTRO.ROUTE,
        loadComponent: () => import('./cotizacion/features/register-cotizacion-produccion/register-cotizacion-produccion.component').then(c => c.RegisterCotizacionProduccionComponent)
    },
    {
        path: 'cotizacion-produccion/modificar',
        loadComponent: () => import('./cotizacion/features/register-cotizacion-produccion/register-cotizacion-produccion.component').then(c => c.RegisterCotizacionProduccionComponent)
    },

    {
        path: MODULO_COMERCIAL.ACCESOS.ORDEN_PEDIDO.ROUTE,
        loadComponent: () => import('./orden-pedido/features/list-orden-pedido/list-orden-pedido.component').then(c => c.ListOrdenPedidoComponent),
        data: { type: 'orden-pedido' }
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.ORDEN_PEDIDO_REGISTRO.ROUTE,
        loadComponent: () => import('./orden-pedido/features/register-orden-pedido/register-orden-pedido.component').then(c => c.RegisterOrdenPedidoComponent)
    },
    {
        path: 'orden-pedido/modificar',
        loadComponent: () => import('./orden-pedido/features/register-orden-pedido/register-orden-pedido.component').then(c => c.RegisterOrdenPedidoComponent)
    },

    {
        path: MODULO_COMERCIAL.ACCESOS.ORDEN_PEDIDO_PRODUCCION.ROUTE,
        loadComponent: () => import('./orden-pedido/features/list-orden-pedido/list-orden-pedido.component').then(c => c.ListOrdenPedidoComponent),
        data: { type: 'orden-pedido-produccion' }
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.ORDEN_PEDIDO_PRODUCCION_REGISTRO.ROUTE,
        loadComponent: () => import('./orden-pedido/features/register-orden-pedido-produccion/register-orden-pedido-produccion.component').then(c => c.RegisterOrdenPedidoProduccionComponent)
    },
    {
        path: 'orden-pedido-produccion/modificar',
        loadComponent: () => import('./orden-pedido/features/register-orden-pedido-produccion/register-orden-pedido-produccion.component').then(c => c.RegisterOrdenPedidoProduccionComponent)
    },

    {
        path: MODULO_COMERCIAL.ACCESOS.GUIA_REMISION.ROUTE,
        loadComponent: () => import('./guia-remision/features/list-guia-remision/list-guia-remision.component').then(c => c.ListGuiaRemisionComponent),
        data: { type: 'guia-remision' }
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.GUIA_REMISION_REGISTRO.ROUTE,
        loadComponent: () => import('./guia-remision/features/register-guia-remision/register-guia-remision.component').then(c => c.RegisterGuiaRemisionComponent)
    },

    {
        path: MODULO_COMERCIAL.ACCESOS.COMPROBANTE_VENTA.ROUTE,
        loadComponent: () => import('./ventas-factura-guia/features/list-ventas-factura-guia/list-ventas-factura-guia.component').then(c => c.ListVentasFacturaGuiaComponent),
        data: { type: 'comprobante-venta' }
    },
     {
        path: MODULO_COMERCIAL.ACCESOS.COMPROBANTE_DEVOLUCION_RECARGO.ROUTE,
        loadComponent: () => import('./ventas-factura-guia/features/list-ventas-factura-guia/list-ventas-factura-guia.component').then(c => c.ListVentasFacturaGuiaComponent),
        data: { type: 'comprobante-devolucion-recargo' }
    },

    {
        path: MODULO_COMERCIAL.ACCESOS.COMPROBANTE_VENTA_REGISTRO.ROUTE,
        loadComponent: () => import('./ventas-factura-guia/features/register-ventas-factura-guia/register-ventas-factura-guia.component').then(c => c.RegisterVentasFacturaGuiaComponent)
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.COMPROBANTE_VENTA_EXTEMPORANEO_REGISTRO.ROUTE,
        loadComponent: () => import('./soporte/register-comprobante-venta-extemporaneo/register-comprobante-venta-extemporaneo.component').then(c => c.RegisterComprobanteVentaExtemporaneoComponent)
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.COMPROBANTE_DEVOLUCION_RECARGO_REGISTRO.ROUTE,
        loadComponent: () => import('./ventas-factura-guia/features/register-devolucion-recargo/register-devolucion-recargo.component').then(c => c.RegisterDevolucionRecargoComponent)
    },

    {
        path: MODULO_COMERCIAL.ACCESOS.CONSULTA_PERCEPCION.ROUTE,
        loadComponent: () => import('./percepcion/comprobante-percepcion/features/list-comprobante-percepcion/list-comprobante-percepcion.component').then(c => c.ListComprobantePercepcionComponent),
        data: { type: 'comprobante-percepcion' }
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.REGISTRO_PERCEPCION.ROUTE,
        loadComponent: () => import('./percepcion/comprobante-percepcion/features/register-comprobante-percepcion/register-comprobante-percepcion.component').then(c => c.RegisterComprobantePercepcionComponent)
    },
    {
        path: 'percepciones/comprobante-percepcion/modificar',
        loadComponent: () => import('./percepcion/comprobante-percepcion/features/register-comprobante-percepcion/register-comprobante-percepcion.component').then(c => c.RegisterComprobantePercepcionComponent)
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.PERCEPCIONES_REPORTES.ROUTE,
        loadChildren: () => import('./percepcion/reportes/percepcion-reportes.routes').then(c => c.default)
    },

    {
        path: MODULO_COMERCIAL.ACCESOS.ORDEN_DEVOLUCION.ROUTE,
        loadComponent: () => import('./orden-devolucion/features/list-orden-devolucion/list-orden-devolucion.component').then(c => c.ListOrdenDevolucionComponent),
        data: { type: 'orden-devolucion' }
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.ORDEN_DEVOLUCION_REGISTRO.ROUTE,
        loadComponent: () => import('./orden-devolucion/features/register-orden-devolucion/register-orden-devolucion.component').then(c => c.RegisterOrdenDevolucionComponent)
    },
    {
        path: 'orden-devolucion/modificar',
        loadComponent: () => import('./orden-devolucion/features/register-orden-devolucion/register-orden-devolucion.component').then(c => c.RegisterOrdenDevolucionComponent)
    },

    {
        path: MODULO_COMERCIAL.ACCESOS.FACTURAS_GUIAS.ROUTE,
        loadComponent: () => import('./ventas-factura-guia/features/list-ventas-factura-guia/list-ventas-factura-guia.component').then(c => c.ListVentasFacturaGuiaComponent),
        data: { type: 'comprobante-factura-guia' }
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.COMUNICACION_BAJA.ROUTE,
        loadComponent: () => import('./consultas/comunicacion-baja-resumen-diario/features/list-comunicacion-baja-resumen-diario/list-comunicacion-baja-resumen-diario.component').then(c => c.ListComunicacionBajaResumenDiarioComponent),
        data: { type: 'comunicacion-baja' }
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.RESUMEN_DIARIO.ROUTE,
        loadComponent: () => import('./consultas/comunicacion-baja-resumen-diario/features/list-comunicacion-baja-resumen-diario/list-comunicacion-baja-resumen-diario.component').then(c => c.ListComunicacionBajaResumenDiarioComponent),
        data: { type: 'resumen-diario' }
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.CPE_ANTICIPO_CLIENTE.ROUTE,
        loadComponent: () => import('./consultas/cpe-anticipos-cliente/features/list-cpe-anticipos-cliente/list-cpe-anticipos-cliente.component').then(c => c.ListCpeAnticiposClienteComponent),
        data: { type: 'cpe-anticipos-cliente' }
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.ACTIVAR_DOCUMENTOS_ANULADOS.ROUTE,
        loadComponent: () => import('./soporte/activar-documentos-anulados/features/list-activar-documentos-anulados/list-activar-documentos-anulados.component').then(c => c.ListActivarDocumentosAnuladosComponent),
        data: { type: 'activar-documentos-anulados' }
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.DESBLOQUEAR_DOCUMENTOS.ROUTE,
        loadComponent: () => import('./soporte/desbloquear-documentos/features/list-desbloquear-documentos/list-desbloquear-documentos.component').then(c => c.ListDesbloquearDocumentosComponent),
        data: { type: 'desbloquear-documentos' }
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.GUIA_REMISION_EXTEMPORANEO_REGISTRO.ROUTE,
        loadComponent: () => import('./soporte/register-guia-remision-extemporaneo/register-guia-remision-extemporaneo.component').then(c => c.RegisterGuiaRemisionExtemporaneoComponent)
    },

    {
        path: MODULO_COMERCIAL.ACCESOS.MANTENIMIENTO.ROUTE,
        loadComponent: () => import('./comisiones/mantenimiento/features/list-comisiones-mensuales-vendedor/list-comisiones-mensuales-vendedor.component').then(c => c.ListComisionesMensualesVendedorComponent),
        data: { type: 'mantenimiento' }
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.REPORTES_COMERCIAL_GENERAL.ROUTE,
        loadChildren: () => import('./reportes/reportes-general.routes').then(c => c.default)
    },
    {
        path: MODULO_COMERCIAL.ACCESOS.REPORTES_COMISIONES.ROUTE,
        loadChildren: () => import('./comisiones/reportes/comisiones-reportes.routes').then(c => c.default)
    }
] as Routes
