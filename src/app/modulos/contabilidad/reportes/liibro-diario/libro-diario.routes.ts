import { Routes } from '@angular/router';
import { MODULO_CONTABILIDAD } from '@contabilidad/accesos';

export default [
    {
        path:'', loadComponent:() => import('./features/main-reportes-libro-diario/main-reportes-libro-diario.component'),
        data:{
            title:'Libro diario'
        },
        children: [
        { 
            path: '',pathMatch: 'full',redirectTo: MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_DIARIO.ROUTE
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_DIARIO.ROUTE, loadComponent:()=> import('./features/reportes-libro-diario/reportes-libro-diario.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_DIARIO.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_DIARIO_SIMPLIFICADO.ROUTE, loadComponent:()=> import('./features/reportes-libro-diario-simplificado/reportes-libro-diario-simplificado.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_DIARIO_SIMPLIFICADO.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_DIARIO_RESUMEN.ROUTE, loadComponent:()=> import('./features/reportes-libro-diario-resumen/reportes-libro-diario-resumen.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_DIARIO_RESUMEN.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_DIARIO_CONSISTENCIA.ROUTE, loadComponent:()=> import('./features/reportes-libro-consistencia/reportes-libro-consistencia.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_LIBRO_DIARIO_CONSISTENCIA.TITLE
            }
        },

        ]
    }
] as Routes