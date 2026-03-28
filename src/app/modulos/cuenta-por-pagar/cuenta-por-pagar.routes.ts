import { Routes } from '@angular/router';
import { MODULO_CUENTA_PAGAR } from './accesos';

export default [
  {
    path: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_PAGO.ROUTE,
    loadComponent: () => import('./planilla/planilla-shared/features/list-planilla/list-planilla.component'),
    data: { planilla: 'planilla-pago' }
  },
  {
    path: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_PAGO_REGISTRO.ROUTE,
    loadComponent: () => import('./planilla/planilla-pago/features/register-planilla-pagos/register-planilla-pagos.component'),
  },
  {
    path: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_PAGO_EDITAR.ROUTE,
    loadComponent: () => import('./planilla/planilla-pago/features/register-planilla-pagos/register-planilla-pagos.component'),
  },
  {
    path: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_CANJES_REFINACIONES.ROUTE,
    loadComponent: () => import('./planilla/planilla-shared/features/list-planilla/list-planilla.component'),
    data: { planilla: 'planilla-canjes' }
  },
  {
    path: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_CANJES_REFINACIONES_REGISTRO.ROUTE,
    loadComponent: () => import('./planilla/planilla-canjes-refinanciaciones/features/register-canjes-refinanciaciones/register-canjes-refinanciaciones.component'),
  },
  {
    path: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_CANJES_REFINACIONES_EDITAR.ROUTE,
    loadComponent: () => import('./planilla/planilla-canjes-refinanciaciones/features/register-canjes-refinanciaciones/register-canjes-refinanciaciones.component'),
  },
  {
    path: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS.ROUTE,
    loadComponent: () => import('./planilla/planilla-shared/features/list-planilla/list-planilla.component'),
    data: { planilla: 'documentos-varios' }
  },
  {
    path: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS_REGISTRO.ROUTE,
    loadComponent: () => import('./planilla/planilla-documentos-varios/features/register-planilla-documentos-varios/register-planilla-documentos-varios.component'),
  },
  {
    path: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS_EDITAR.ROUTE,
    loadComponent: () => import('./planilla/planilla-documentos-varios/features/register-planilla-documentos-varios/register-planilla-documentos-varios.component'),
  },
  {
    path: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS_CARGOS_ABONOS.ROUTE,
    loadComponent: () => import('./planilla/planilla-shared/features/list-planilla/list-planilla.component'),
    data: { planilla: 'documentos-varios-cargos-abonos' }
  },
  {
    path: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS_CARGOS_ABONOS_REGISTRO.ROUTE,
    loadComponent: () => import('./planilla/planilla-documentos-varios/features/register-planilla-documentos-varios-cargos/register-planilla-documentos-varios-cargos.component'),
  },
  {
    path: MODULO_CUENTA_PAGAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS_CARGOS_ABONOS_EDITAR.ROUTE,
    loadComponent: () => import('./planilla/planilla-documentos-varios/features/register-planilla-documentos-varios-cargos/register-planilla-documentos-varios-cargos.component'),
  },
  {
    path: MODULO_CUENTA_PAGAR.ACCESOS.CONSULTAS_ESTADO_CUENTA.ROUTE,
    loadComponent: () => import('./consultas/features/estado-cuenta-proveedor/estado-cuenta-proveedor.component')
  },
  {
    path: MODULO_CUENTA_PAGAR.ACCESOS.SOPORTE_ACTUALIZACION_SALDOS_MIGRADOS.ROUTE,
    loadComponent: () => import('./soporte/actualizacion-saldos-migrados/features/list-saldos-migrados/list-saldos-migrados.component')
  },
  {
    path: MODULO_CUENTA_PAGAR.ACCESOS.REPORTES.ROUTE, loadChildren: () => import('./reportes/reportes-cxp.routes')
  },
] as Routes;
