import { Routes } from '@angular/router';
import { MODULO_CONTABILIDAD } from '@contabilidad/accesos';
import { PAGES_REPORTES_LIBRO_INVENTARIO_BALANCE } from './utils/constantes';

export default [
    {
        path:'', loadComponent:() => import('./features/main-reportes-libro-inventario-balance/main-reportes-libro-inventario-balance.component'),
        data:{
            title:'Libro inventario y balance'
        },
        children: [
        { 
            path: '',pathMatch: 'full',redirectTo: MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_BALANCE_ESTADO_RESULTADOS.ROUTE
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_BALANCE_ESTADO_RESULTADOS.ROUTE, loadComponent:()=> import('./features/reportes-libro-inventario-balance-generico/reportes-libro-inventario-balance-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_BALANCE_ESTADO_RESULTADOS.TITLE,
                order: PAGES_REPORTES_LIBRO_INVENTARIO_BALANCE.ESTADO_RESULTADOS
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_BALANCE_SITUACION_FINANCIERA.ROUTE, loadComponent:()=> import('./features/reportes-libro-inventario-balance-generico/reportes-libro-inventario-balance-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_BALANCE_SITUACION_FINANCIERA.TITLE,
                order: PAGES_REPORTES_LIBRO_INVENTARIO_BALANCE.SITUACION_FINANCIERA
            }
        },
        ]
    }
] as Routes