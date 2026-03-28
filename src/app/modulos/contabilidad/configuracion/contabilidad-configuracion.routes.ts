import { Routes } from "@angular/router";
import { MODULO_CONTABILIDAD } from "@contabilidad/accesos";


export default [
    {
        path:'', loadComponent:() => import('./main-configuracion/main-configuracion.component').then(c => c.MainConfiguracionComponent),
        data:{
            title:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_OPERACIONES.ROUTE
        },
        children: [
        { 
            path: '',pathMatch: 'full',redirectTo: MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_OPERACIONES.ROUTE
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_OPERACIONES.ROUTE, loadComponent:()=> import('./operaciones/features/list-operaciones/list-operaciones.component').then(c => c.ListOperacionesComponent), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_OPERACIONES.TITLE
            }
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_PERIODOS_CONTABLES.ROUTE, loadComponent:()=> import('./periodos-contables/features/list-periodos-contables/list-periodos-contables.component').then(c => c.ListPeriodosContablesComponent),
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_PERIODOS_CONTABLES.TITLE
            }
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_TIPO_ANALITICA.ROUTE, loadComponent:()=> import('./tipos-analitica/features/list-tipo-analitica/list-tipo-analitica.component'),
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_TIPO_ANALITICA.TITLE
            }
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_PROYECTOS.ROUTE, loadComponent:()=> import('./proyectos/features/list-proyectos/list-proyectos.component'),
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_PROYECTOS.TITLE
            }
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_CENTRO_COSTO.ROUTE, loadComponent:()=> import('./centro-costo/features/list-centro-costo/list-centro-costo.component'),
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_CENTRO_COSTO.TITLE
            }
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_LIBROS_CONTABLES.ROUTE, loadComponent:()=> import('./libros-contables/features/list-libro-contable/list-libro-contable.component'),
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_LIBROS_CONTABLES.TITLE
            }
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_CUENTAS_POR_LIBROS.ROUTE, loadComponent:()=> import('./cuentas-x-libro/features/list-cuentas-libros/list-cuentas-libros.component'),
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_CUENTAS_POR_LIBROS.TITLE
            }
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_TIPO_DOCUMENTO.ROUTE, loadComponent:()=> import('./tipo-documento/features/list-tipo-documento/list-tipo-documento.component'),
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_TIPO_DOCUMENTO.TITLE
            }
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_MOTIVOS_DESTINO.ROUTE, loadComponent:()=> import('./motivos-destino/features/list-motivo-destino/list-motivo-destino.component'),
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_MOTIVOS_DESTINO.TITLE
            }
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_CHEQUES.ROUTE, loadComponent:()=> import('./cheque/features/list-cheques/list-cheques.component'),
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_CHEQUES.TITLE
            }
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_UBICACIONES.ROUTE, loadComponent:()=> import('./ubicaciones/features/list-ubicaciones/list-ubicaciones.component'),
            data: {
                title:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_UBICACIONES.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_CIERRE_CONTABLE.ROUTE, loadComponent:()=> import('./cierre-contable/features/list-cierre-contable/list-cierre-contable.component'),
            data: {
                title:MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION_CIERRE_CONTABLE.TITLE
            }
        },
        ]
    }
] as Routes