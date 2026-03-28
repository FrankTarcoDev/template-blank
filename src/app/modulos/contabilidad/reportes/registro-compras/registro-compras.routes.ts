import { Routes } from '@angular/router';
import { MODULO_CONTABILIDAD } from '@contabilidad/accesos';

export default [
    {
        path:'', loadComponent:() => import('./features/main-reportes-registro-compras/main-reportes-registro-compras.component'),
        data:{
            title:'Registro de compras'
        },
        children: [
        { 
            path: '',pathMatch: 'full',redirectTo: MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_CONSISTENCIA.ROUTE
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_CONSISTENCIA.ROUTE, loadComponent:()=> import('./features/reportes-consistencia-compras/reportes-consistencia-compras.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_CONSISTENCIA.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_DOCUMENTO.ROUTE, loadComponent:()=> import('./features/reportes-documento/reportes-documento.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_DOCUMENTO.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_PROVEEDOR.ROUTE, loadComponent:()=> import('./features/reportes-proveedor/reportes-proveedor.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_PROVEEDOR.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_ASIENTO.ROUTE, loadComponent:()=> import('./features/reportes-asiento/reportes-asiento.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_ASIENTO.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_DETRACCIONES.ROUTE, loadComponent:()=> import('./features/reportes-detracciones/reportes-detracciones.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_DETRACCIONES.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_GUIAS_INTERNAS.ROUTE, loadComponent:()=> import('./features/reportes-guias-internas-relacionadas/reportes-guias-internas-relacionadas.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_GUIAS_INTERNAS.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_PROYECTO.ROUTE, loadComponent:()=> import('./features/reportes-proyectos/reportes-proyectos.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_PROYECTO.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_SIRE.ROUTE, loadComponent:()=> import('./features/reportes-sire-relacionadas/reportes-sire-relacionadas.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_REGISTRO_COMPRAS_SIRE.TITLE
            }
        },
        ]
    }
] as Routes