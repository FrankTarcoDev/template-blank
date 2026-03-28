import { Routes } from '@angular/router';
import { MODULO_CUENTA_COBRAR } from './accesos';
import { PlanillaBancoTipo } from './planilla-bancos/utils/constantes';

export default [

  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_COBRANZA.ROUTE,
    loadComponent: () => import('./planilla/cobranza/features/list-planilla-cobranza/list-planilla-cobranza.component')
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_COBRANZA_REGISTER.ROUTE,
    loadComponent: () => import('./planilla/cobranza/features/register-planilla-cobranza/register-planilla-cobranza.component')
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_COBRANZA_EDIT.ROUTE,
    loadComponent: () => import('./planilla/cobranza/features/register-planilla-cobranza/register-planilla-cobranza.component')
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_CANJES_REFINACIONES.ROUTE,
    loadComponent: () => import('./planilla/canjes-refinanciaciones/features/list-planilla-canjes-refinanciaciones/list-planilla-canjes-refinanciaciones.component'),
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS.ROUTE,
    loadComponent: () => import('./planilla/documentos-varios/features/list-planilla-documentos-varios/list-planilla-documentos-varios.component'),
    data: { planilla: 'documentos-varios' }
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS_REGISTER.ROUTE,
    loadComponent: () => import('./planilla/documentos-varios/features/register-planilla-documentos-varios/register-planilla-documentos-varios.component')
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_DOCUMENTOS_VARIOS_EDIT.ROUTE,
    loadComponent: () => import('./planilla/documentos-varios/features/register-planilla-documentos-varios/register-planilla-documentos-varios.component')
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_EXTORNOS_COBRANZA.ROUTE,
    loadComponent: () => import('./planilla/extorno-cobranza/features/list-planilla-extorno-cobranza/list-planilla-extorno-cobranza.component')
  },

  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_ENVIO_DOCUMENTO_BANCO.ROUTE,
    loadComponent: () => import('./planilla-bancos/features/list-planilla-bancos/list-planilla-bancos.component'),
    data: { usecase: PlanillaBancoTipo.ENVIO_DOCUMENTOS }
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_INGRESO_BANCO.ROUTE,
    loadComponent: () => import('./planilla-bancos/features/list-planilla-bancos/list-planilla-bancos.component'),
    data: { usecase: PlanillaBancoTipo.INGRESO_DOCUMENTOS }
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_RETIRO_BANCO.ROUTE,
    loadComponent: () => import('./planilla-bancos/features/list-planilla-bancos/list-planilla-bancos.component'),
    data: { usecase: PlanillaBancoTipo.RETIRO_DOCUMENTOS }
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_PROTESTO.ROUTE,
    loadComponent: () => import('./planilla-bancos/features/list-planilla-bancos/list-planilla-bancos.component'),
    data: { usecase: PlanillaBancoTipo.PROTESTO }
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_CANCELACION_DESCUENTO.ROUTE,
    loadComponent: () => import('./planilla-bancos/features/list-planilla-bancos/list-planilla-bancos.component'),
    data: { usecase: PlanillaBancoTipo.CANCELACION_DESCUENTO }
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_CARGO_DOCUMENTO.ROUTE,
    loadComponent: () => import('./planilla-bancos/features/list-planilla-bancos/list-planilla-bancos.component'),
    data: { usecase: PlanillaBancoTipo.CARGO_DOCUMENTO }
  },

  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.CONSULTAS_ESTADO_CUENTA.ROUTE,
    loadComponent: () => import('./consultas/estado-cuenta/features/estado-cuenta-cliente/estado-cuenta-cliente.component'),
  },

  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.CONSULTAS_DOCUMENTOS.ROUTE,
    loadComponent: () => import('./consultas/documentos/features/consulta-documentos-cliente/consulta-documentos-cliente.component'),
  },

  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_AVISO_VENCIMIENTO.ROUTE,
    loadChildren: () => import('./soporte/cuentas-cobrar-soporte.routes')
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.REPORTES.ROUTE, loadChildren: () => import('./reportes/reportes-cxc.routes')
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_CANJES_REFINACIONES_REGISTER.ROUTE,
    loadComponent: () => import('./planilla/canjes-refinanciaciones/features/register-canjes-refinanciaciones/register-canjes-refinanciaciones.component')
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_CANJES_REFINACIONES_EDIT.ROUTE,
    loadComponent: () => import('./planilla/canjes-refinanciaciones/features/register-canjes-refinanciaciones/register-canjes-refinanciaciones.component')
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_ENVIO_DOCUMENTO_BANCO_REGISTER.ROUTE, loadComponent: () => import('./planilla-bancos/features/register-planilla-bancos/register-planilla-bancos.component')
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_BANCOS_ENVIO_DOCUMENTO_BANCO_EDIT.ROUTE, loadComponent: () => import('./planilla-bancos/features/register-planilla-bancos/register-planilla-bancos.component')
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_RENOVACION_REGISTER.ROUTE, loadComponent: () => import('./planilla-bancos/features/register-planilla-bancos/register-planilla-bancos.component')
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_RENOVACION_EDIT.ROUTE, loadComponent: () => import('./planilla-bancos/features/register-planilla-bancos/register-planilla-bancos.component')
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.PLANILLA_RENOVACION.ROUTE,
    loadComponent: () => import('./planilla-bancos/features/list-planilla-bancos/list-planilla-bancos.component'),
    data: { usecase: PlanillaBancoTipo.RENOVACION }
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_ACTUALIZACION_SALDOS_MIGRADOS.ROUTE,
    loadComponent: () => import('./soporte/actualiza-saldos-migrados/features/list-saldos-migrados/list-saldos-migrados.component')
  },
  {
    path: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_ACTUALIZACION_NUMEROS_UNICOS_LETRA.ROUTE,
    loadComponent: () => import('./soporte/actualiza-numeros-unicos/features/actualiza-numeros-unicos/actualiza-numeros-unicos.component')
  }
] as Routes;
