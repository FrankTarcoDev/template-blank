import { MODULO_CONTABILIDAD } from '@contabilidad/accesos';
import { PAGES_REPORTES_LIBRO_INVENTARIO_IMPRESO } from './utils/constantes';
import { Routes } from '@angular/router';

export default [
    {
        path:'', loadComponent:() => import('./features/main-libro-inventario-impreso/main-libro-inventario-impreso.component'),
        data:{
            title:'Libro inventario impreso'
        },
        children: [
        { 
            path: '',pathMatch: 'full',redirectTo: MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_12.ROUTE
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_12.ROUTE, loadComponent:()=> import('./features/libro-inventario-impreso-generico/libro-inventario-impreso-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_12.TITLE,
                order: PAGES_REPORTES_LIBRO_INVENTARIO_IMPRESO[12]
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_14.ROUTE, loadComponent:()=> import('./features/libro-inventario-impreso-generico/libro-inventario-impreso-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_14.TITLE,
                order: PAGES_REPORTES_LIBRO_INVENTARIO_IMPRESO[14]
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_16.ROUTE, loadComponent:()=> import('./features/libro-inventario-impreso-generico/libro-inventario-impreso-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_16.TITLE,
                order: PAGES_REPORTES_LIBRO_INVENTARIO_IMPRESO[16]
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_19.ROUTE, loadComponent:()=> import('./features/libro-inventario-impreso-generico/libro-inventario-impreso-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_19.TITLE,
                order: PAGES_REPORTES_LIBRO_INVENTARIO_IMPRESO[19]
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_41.ROUTE, loadComponent:()=> import('./features/libro-inventario-impreso-generico/libro-inventario-impreso-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_41.TITLE,
                order: PAGES_REPORTES_LIBRO_INVENTARIO_IMPRESO[41]
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_42.ROUTE, loadComponent:()=> import('./features/libro-inventario-impreso-generico/libro-inventario-impreso-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_42.TITLE,
                order: PAGES_REPORTES_LIBRO_INVENTARIO_IMPRESO[42]
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_46.ROUTE, loadComponent:()=> import('./features/libro-inventario-impreso-generico/libro-inventario-impreso-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_46.TITLE,
                order: PAGES_REPORTES_LIBRO_INVENTARIO_IMPRESO[46]
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_47.ROUTE, loadComponent:()=> import('./features/libro-inventario-impreso-generico/libro-inventario-impreso-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_INVENTARIO_IMPRESO_47.TITLE,
                order: PAGES_REPORTES_LIBRO_INVENTARIO_IMPRESO[47]
            }
        },
        ]
    }
] as Routes