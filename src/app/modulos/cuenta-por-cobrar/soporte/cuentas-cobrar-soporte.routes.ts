import { Routes } from '@angular/router';
import { MODULO_CUENTA_COBRAR } from '@cuentas-cobrar/accesos';
import { PAGES_SOPORTE_AVISO_VENCIMIENTO } from './aviso-vencimiento/utils/constantes';

export default [
    {
        path:'', loadComponent:() => import('./aviso-vencimiento/features/main-aviso-vencimiento/main-aviso-vencimiento.component'),
        data:{
            title:'Config. aviso de vencimiento'
        },
        children: [
        { 
            path: '',pathMatch: 'full',redirectTo: MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_AVISO_VENCIMIENTO_VENCIDOS.ROUTE
        },
        {
            path:MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_AVISO_VENCIMIENTO_VENCIDOS.ROUTE, loadComponent:()=> import('./aviso-vencimiento/features/soporte-aviso-vencimiento-generico/soporte-aviso-vencimiento-generico.component'), 
            data:{
                title:MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_AVISO_VENCIMIENTO_VENCIDOS.TITLE,
                order: PAGES_SOPORTE_AVISO_VENCIMIENTO.VENCIDOS
            }
        },
        {
            path:MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_AVISO_VENCIMIENTO_POR_VENCER.ROUTE, loadComponent:()=> import('./aviso-vencimiento/features/soporte-aviso-vencimiento-generico/soporte-aviso-vencimiento-generico.component'), 
            data:{
                title:MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_AVISO_VENCIMIENTO_POR_VENCER.TITLE,
                order: PAGES_SOPORTE_AVISO_VENCIMIENTO.POR_VENCER
            }
        },

        {
            path:MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_AVISO_VENCIMIENTO_TODOS.ROUTE, loadComponent:()=> import('./aviso-vencimiento/features/soporte-aviso-vencimiento-generico/soporte-aviso-vencimiento-generico.component'), 
            data:{
                title:MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_AVISO_VENCIMIENTO_TODOS.TITLE,
                order: PAGES_SOPORTE_AVISO_VENCIMIENTO.TODOS
            }
        },

        {
            path:MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_AVISO_VENCIMIENTO_ENVIO.ROUTE, loadComponent:()=> import('./aviso-vencimiento/features/cuenta-cobrar-soporte-envio-masivo/cuenta-cobrar-soporte-envio-masivo.component'), 
            data:{
                title:MODULO_CUENTA_COBRAR.ACCESOS.SOPORTE_AVISO_VENCIMIENTO_ENVIO.TITLE,
                order: PAGES_SOPORTE_AVISO_VENCIMIENTO.ENVIO
            }
        },
        ]
    }
] as Routes