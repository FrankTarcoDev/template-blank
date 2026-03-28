import { Routes } from "@angular/router";
import { MODULO_CONTABILIDAD } from "@contabilidad/accesos";
import { PAGES_DIFERENCIA_CAMBIO_CONTABILIDAD } from "./shared/utils/constantes";


export default [
    {
        path:'',
        children: [
        { 
            path: '',pathMatch: 'full',redirectTo: MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_CUENTA_ANALISIS.ROUTE
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_CUENTA_ANALISIS.ROUTE, loadComponent:()=> import('./cuenta-analisis/features/main-cuenta-analisis/main-cuenta-analisis.component'), 
            data:{
                title:'Diferencia de cambio por cuenta de análisis',
                order: PAGES_DIFERENCIA_CAMBIO_CONTABILIDAD.CUENTA_ANALISIS
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_CUENTA.ROUTE, loadComponent:()=> import('./cuenta/features/main-cuenta/main-cuenta.component'), 
            data:{
                title:'Diferencia de cambio por cuenta',
                order: PAGES_DIFERENCIA_CAMBIO_CONTABILIDAD.CUENTA
            }
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO_AJUSTE_REDONDEO.ROUTE, loadComponent:()=> import('./redondeo/features/main-redondeo/main-redondeo.component'), 
            data:{
                title:'Ajuste por redondeo (céntimos)',
                order: PAGES_DIFERENCIA_CAMBIO_CONTABILIDAD.REDONDEO
            }
        },
        ]
    }
] as Routes