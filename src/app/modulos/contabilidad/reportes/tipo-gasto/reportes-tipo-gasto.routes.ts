import { Routes } from '@angular/router';
import { MODULO_CONTABILIDAD } from '@contabilidad/accesos';
import { PAGES_REPORTES_TIPO_GASTO } from './utils/constantes';

export default [
    {
        path:'', loadComponent:() => import('./features/main-reportes-tipo-gasto/main-reportes-tipo-gasto.component'),
        data:{
            title:'Tipo de gastos'
        },
        children: [
        { 
            path: '',pathMatch: 'full',redirectTo: MODULO_CONTABILIDAD.ACCESOS.REPORTES_TIPO_GASTOS_CENTRO_COSTO.ROUTE
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_TIPO_GASTOS_CENTRO_COSTO.ROUTE, loadComponent:()=> import('./features/reportes-gastos-centro-costo/reportes-gastos-centro-costo.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_TIPO_GASTOS_CENTRO_COSTO.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_TIPO_GASTOS_PROYECTO.ROUTE, loadComponent:()=> import('./features/reportes-gastos-proyecto/reportes-gastos-proyecto.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_TIPO_GASTOS_PROYECTO.TITLE,
                order:PAGES_REPORTES_TIPO_GASTO.PROYECTO
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_TIPO_GASTOS_SUBCENTRO_COSTO.ROUTE, loadComponent:()=> import('./features/reportes-gastos-subcentro-costo/reportes-gastos-subcentro-costo.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_TIPO_GASTOS_SUBCENTRO_COSTO.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_TIPO_GASTOS_PRESUPUESTADO_EJECUTADO.ROUTE, loadComponent:()=> import('./features/reportes-gastos-proyecto/reportes-gastos-proyecto.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_TIPO_GASTOS_PRESUPUESTADO_EJECUTADO.TITLE,
                order:PAGES_REPORTES_TIPO_GASTO.PROYECTO_PRESUPUESTADO_EJECUTADO
            }
        },

        ]
    }
] as Routes