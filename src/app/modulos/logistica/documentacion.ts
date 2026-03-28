import { DocEntry } from '@shared/utils/constantes-documentacion';

export const LOGISTICA_DOCS: DocEntry[] = [
    ['app-list-orden-compra', () => import('./orden-compra/docs/orden-compra-list.md')],
    ['app-register-orden-compra', () => import('./orden-compra/docs/orden-compra-register.md')],
    ['app-list-requerimiento-compra', () => import('./requerimiento-compra/docs/requerimiento-compra-list.md')],
    ['app-register-requerimiento-compra', () => import('./requerimiento-compra/docs/requerimiento-compra-register.md')],
    ['app-list-guia-interna-servicios-despacho', () => import('./guia-interna-servicios-despacho/docs/guia-interna-servicios-despacho-list.md')],
    ['app-register-guia-interna', () => import('./guia-interna-servicios-despacho/docs/guia-interna-register.md')],
    ['app-register-guia-despacho', () => import('./guia-interna-servicios-despacho/docs/guia-despacho-register.md')],
    ['app-list-toma-inventario', () => import('./toma-inventario/docs/toma-inventario-list.md')],
    ['app-register-toma-inventario', () => import('./toma-inventario/docs/toma-inventario-register.md')]
]