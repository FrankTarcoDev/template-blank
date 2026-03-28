import { Routes } from '@angular/router';
import { MODULO_CONTABILIDAD } from '@contabilidad/accesos';

export default [
    {
        path: MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_DIARIO.SUBPATH_MODULE,
        loadChildren: () => import('./liibro-diario/libro-diario.routes')
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_MAYOR.ROUTE,
        loadComponent: () => import('./libro-mayor/features/libro-mayor.component')
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS.SUBPATH_MODULE,
        loadChildren: () => import('./registro-compras/registro-compras.routes')
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.REPORTES_HONORARIOS.SUBPATH_MODULE,
        loadChildren: () => import('./honorarios/reportes-honorarios.routes')
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.REPORTES_BALANCE_COMPROBACION.SUBPATH_MODULE,
        loadChildren: () => import('./balance-comprobacion/balance-comprobacion.routes')
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.REPORTES_MOVIMIENTOS.SUBPATH_MODULE,
        loadChildren: () => import('./movimientos/reportes-movimientos.routes')
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.REPORTES_TIPO_GASTOS.SUBPATH_MODULE,
        loadChildren: () => import('./tipo-gasto/reportes-tipo-gasto.routes')
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.REPORTES_ANALITICA_CUENTAS.ROUTE,
        loadComponent: () => import('./analitica-cuentas/features/analitica-cuentas.component'),
        data:{
            title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_ANALITICA_CUENTAS.TITLE
        }
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.REPORTES_SALDOS_CUENTAS.ROUTE,
        loadComponent: () => import('./acumulado-anual/features/acumulado-anual.component'),
        data:{
            title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_SALDOS_CUENTAS.TITLE
        }
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.REPORTES_CAJA_BANCO.SUBPATH_MODULE,
        loadChildren: () => import('./caja-banco/reportes-caja-banco.routes')
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.REPORTES_GANANCIA_PERDIDA.ROUTE,
        loadComponent: () => import('./tabulado-ganancia-perdida/features/tabulado-ganancia-perdida.component'),
        data: {
            title: MODULO_CONTABILIDAD.ACCESOS.REPORTES_GANANCIA_PERDIDA.TITLE
        }
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_BALANCE.SUBPATH_MODULE,
        loadChildren: () => import('./libro-inventario-balance/reportes-libro-inventario-balance.routes')
    },

    { path: MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO.SUBPATH_MODULE, 
        loadChildren: () => import('./libro-inventario-impreso/reportes-libro-inventario-impreso.routes') 
    },
] as Routes