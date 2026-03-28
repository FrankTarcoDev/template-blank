import { Routes } from "@angular/router";
import { MODULO_CONTABILIDAD } from "@contabilidad/accesos";
import { PAGES_DIFERENCIA_CAMBIO_CONTABILIDAD } from "@contabilidad/ajuste-diferencia-cambio/shared/utils/constantes";


export default [
    {
        path:'',
        children: [
        { 
            path: '',pathMatch: 'full',redirectTo: MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_CUENTA.ROUTE
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_CUENTA.ROUTE, loadComponent:()=> import('../ajuste-diferencia-cambio/cuenta/features/main-cuenta/main-cuenta.component'), 
            data:{
                title:'Ajuste por dolarización por cuenta contable',
                order: PAGES_DIFERENCIA_CAMBIO_CONTABILIDAD.DOLARIZACION_CUENTA
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_CUENTA_ANALISIS.ROUTE, loadComponent:()=> import('../ajuste-diferencia-cambio/cuenta-analisis/features/main-cuenta-analisis/main-cuenta-analisis.component'), 
            data:{
                title:'Ajuste por dolarización por cuenta de análisis',
                order: PAGES_DIFERENCIA_CAMBIO_CONTABILIDAD.DOLARIZACION_CUENTA_ANALISIS
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION_SOLES.ROUTE, loadComponent:()=> import('./dolarizacion-cuentas-soles/features/main-dolarizacion-cuenta-soles/main-dolarizacion-cuenta-soles.component'), 
            data:{
                title:'Ajuste por dolarización de cuentas contables en soles',
                order: PAGES_DIFERENCIA_CAMBIO_CONTABILIDAD.DOLARIZACION_SOLES
            }
        },

        ]
    }
] as Routes