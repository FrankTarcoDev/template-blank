export const PAGES_SOPORTE_AVISO_VENCIMIENTO = {
    'VENCIDOS':1,
    'POR_VENCER':2,
    'TODOS':3,
    'ENVIO':4
}

export const NIVELES_AVISO_VENCIMIENTO = {
    [PAGES_SOPORTE_AVISO_VENCIMIENTO.VENCIDOS]: 1,
    [PAGES_SOPORTE_AVISO_VENCIMIENTO.POR_VENCER]: 2,
    [PAGES_SOPORTE_AVISO_VENCIMIENTO.TODOS]: 3,
}

export const LIST_NIVELES_AVISO_VENCIMIENTO = [
    { codigo: 1, descri: 'Vencidos'},
    { codigo: 2, descri: 'Por vencer'},
    { codigo: 3, descri: 'Todos'},
]
