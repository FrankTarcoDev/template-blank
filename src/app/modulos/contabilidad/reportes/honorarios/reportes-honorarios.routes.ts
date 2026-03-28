import { Routes } from '@angular/router';
import { MODULO_CONTABILIDAD } from '@contabilidad/accesos';

export default [
    {
        path:'', loadComponent:() => import('./features/main-reportes-honorarios/main-reportes-honorarios.component'),
        data:{
            title:'Honorarios'
        },
        children: [
        { 
            path: '',pathMatch: 'full',redirectTo: MODULO_CONTABILIDAD.ACCESOS.REPORTES_HONORARIOS_REGISTRO.ROUTE
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_HONORARIOS_REGISTRO.ROUTE, loadComponent:()=> import('./features/reportes-registro-honorarios/reportes-registro-honorarios.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_HONORARIOS_REGISTRO.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_HONORARIOS_PROVEEDOR.ROUTE, loadComponent:()=> import('./features/reportes-honorarios-proveedor/reportes-honorarios-proveedor.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_HONORARIOS_PROVEEDOR.TITLE
            }
        },
        ]
    }
] as Routes