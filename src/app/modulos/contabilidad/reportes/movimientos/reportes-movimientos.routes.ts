import { Routes } from '@angular/router';
import { MODULO_CONTABILIDAD } from '@contabilidad/accesos';
import { PAGES_REPORTES_MOVIMIENTOS } from './utils/constantes';

export default [
    {
        path:'', loadComponent:() => import('./features/main-reportes-movimientos/main-reportes-movimientos.component'),
        data:{
            title:'Movimientos'
        },
        children: [
        { 
            path: '',pathMatch: 'full',redirectTo: MODULO_CONTABILIDAD.ACCESOS.REPORTES_MOVIMIENTOS_CUENTA.ROUTE
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_MOVIMIENTOS_CUENTA.ROUTE, loadComponent:()=> import('./features/reportes-movimientos-generico/reportes-movimientos-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_MOVIMIENTOS_CUENTA.TITLE,
                order: PAGES_REPORTES_MOVIMIENTOS.MOVIMIENTOS_CUENTA
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_MOVIMIENTOS_CENTRO_COSTO.ROUTE, loadComponent:()=> import('./features/reportes-movimientos-centro-costo/reportes-movimientos-centro-costo.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_MOVIMIENTOS_CENTRO_COSTO.TITLE,
                order: PAGES_REPORTES_MOVIMIENTOS.MOVIMIENTOS_CENTRO_COSTO
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_MOVIMIENTOS_PROYECTO.ROUTE, loadComponent:()=> import('./features/reportes-movimientos-generico/reportes-movimientos-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_MOVIMIENTOS_PROYECTO.TITLE,
                order: PAGES_REPORTES_MOVIMIENTOS.MOVIMIENTOS_PROYECTO
            }
        },

        ]
    }
] as Routes