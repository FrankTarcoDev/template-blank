import { Routes } from '@angular/router';
import { MODULO_CONTABILIDAD } from '@contabilidad/accesos';
import { PAGES_CAJA_BANCOS_REPORTES } from './utils/constantes';

export default [
    {
        path:'', loadComponent:() => import('./features/main-reportes-caja-banco/main-reportes-caja-banco.component'),
        data:{
            title:'Caja y banco'
        },
        children: [
        { 
            path: '',pathMatch: 'full',redirectTo: MODULO_CONTABILIDAD.ACCESOS.REPORTES_CAJA_BANCO_MOVIMIENTO.ROUTE
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_CAJA_BANCO_MOVIMIENTO.ROUTE, loadComponent:()=> import('./features/reportes-caja-banco-generico/reportes-caja-banco-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_CAJA_BANCO_MOVIMIENTO.TITLE,
                order:PAGES_CAJA_BANCOS_REPORTES.MOVIMIENTOS
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_CAJA_BANCO_CUENTA_CORRIENTE.ROUTE, loadComponent:()=> import('./features/reportes-caja-banco-generico/reportes-caja-banco-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_CAJA_BANCO_CUENTA_CORRIENTE.TITLE,
                order:PAGES_CAJA_BANCOS_REPORTES.CUENTA_CORRIENTE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_CAJA_BANCO_FECHA.ROUTE, loadComponent:()=> import('./features/reportes-caja-banco-fecha/reportes-caja-banco-fecha.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_CAJA_BANCO_FECHA.TITLE,
                order:PAGES_CAJA_BANCOS_REPORTES.FECHA
            }
        },

        ]
    }
] as Routes