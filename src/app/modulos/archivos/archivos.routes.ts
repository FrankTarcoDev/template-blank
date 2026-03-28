import { Routes } from '@angular/router';
import { MODULO_ARCHIVOS } from './accesos';
import { ARCHIVOS_TYPE } from './shared/utils/constantes-mantenimientos';
import { keyArchivos } from './shared/utils/constantes';

export default [
  {
    path: MODULO_ARCHIVOS.ACCESOS.MANTENIMIENTO_TIPO_CAMBIO.ROUTE,
    loadComponent: () => import('./tipo-cambio/features/mantenimiento-tipo-cambio/mantenimiento-tipo-cambio.component')
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.MANTENIMIENTO_ARTICULOS.ROUTE,
    loadComponent: () => import('./articulo/mantenimiento/features/mantenimiento-articulo/mantenimiento-articulo.component')
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.CONSULTA_ARTICULOS.ROUTE,
    loadComponent: () => import('./articulo/mantenimiento/features/consulta-articulo/consulta-articulo.component')
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.CLASES_ARTICULOS.ROUTE,
    loadComponent: () => import('./articulo/clases/features/list-clases-articulo/list-clases-articulo.component')
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.LISTA_PRECIOS_CLIENTES.ROUTE,
    loadComponent: () => import('./articulo/lista-precios-clientes-proveedores/features/list-precios-clientes-proveedores/list-precios-clientes-proveedores.component'),
    data: { type: keyArchivos.LISTA_PRECIOS_CLIENTES }
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.LISTA_PRECIOS_PROVEEDORES.ROUTE,
    loadComponent: () => import('./articulo/lista-precios-clientes-proveedores/features/list-precios-clientes-proveedores/list-precios-clientes-proveedores.component'),
    data: { type: keyArchivos.LISTA_PRECIOS_PROVEEDORES }
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.ARTICULOS_ISC.ROUTE,
    loadComponent: () => import('./articulo/articulos-exonerados-isc/features/articulos-exonerados-isc/articulos-exonerados-isc.component'),
    data: { type: keyArchivos.ARTICULOS_ISC }
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.ARTICULOS_EXONERADOS.ROUTE,
    loadComponent: () => import('./articulo/articulos-exonerados-isc/features/articulos-exonerados-isc/articulos-exonerados-isc.component'),
    data: { type: keyArchivos.ARTICULOS_EXONERADOS }
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.KANBAN.ROUTE,
    loadComponent: () => import('./articulo/kanban/features/list-kanban/list-kanban.component')
  },
  {
    path: 'kanban-detalle',
    loadComponent: () => import('./articulo/kanban/features/register-detalle-kanban/register-detalle-kanban.component')
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.CLONAR_MERCADERIA.ROUTE,
    loadComponent: () => import('./articulo/clonar-mercaderia/features/clonar-mercaderia/clonar-mercaderia.component')
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.MANTENIMIENTO_CLIENTES.ROUTE,
    loadComponent: () => import('./cliente/mantenimiento/features/mantenimiento-cliente/mantenimiento-cliente.component'),
    data: { mantenimiento: ARCHIVOS_TYPE.CLIENTE }
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.CONSULTA_CLIENTES.ROUTE,
    loadComponent: () => import('./cliente/mantenimiento/features/consulta-cliente/consulta-cliente.component')
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.CLASES_CLIENTES.ROUTE,
    loadComponent: () => import('./cliente/clases/features/list-clases-cliente/list-clases-cliente.component')
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.MANTENIMIENTO_PROOVEDORES.ROUTE,
    loadComponent: () => import('./cliente/mantenimiento/features/mantenimiento-cliente/mantenimiento-cliente.component'),
    data: { mantenimiento: ARCHIVOS_TYPE.PROVEEDOR }
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.CONSULTA_PROOVEDORES.ROUTE,
    loadComponent: () => import('./proveedor/features/consulta-proveedor/consulta-proveedor.component')
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.TRANSPORTISTA.ROUTE,
    loadComponent: () => import('./transportista/features/mantenimiento-transportista/mantenimiento-transportista.component')
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.PLAN_CUENTAS.ROUTE,
    loadComponent: () => import('./plan-cuentas/features/mantenimiento-plan-cuentas/mantenimiento-plan-cuentas.component')
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.SUBCENTRO_COSTO.ROUTE,
    loadComponent: () => import('./subcentro-costo/features/mantenimiento-subcentro-costo/mantenimiento-subcentro-costo.component')
  },
  {
    path: MODULO_ARCHIVOS.ACCESOS.MANTENIMIENTO_CONTACTOS.ROUTE,
    loadComponent: () => import('./contacto/features/mantenimiento-contacto/mantenimiento-contacto.component')
  }
] as Routes
