
export const existeValues = {
    'NO_VALIDADO': 1,
    'VALIDO': 2,
    'INVALIDO': 3
} as const

const classMap = {
    [existeValues.NO_VALIDADO]: { class: 'boton-buscar', icon: 'fas fa-search' },
    [existeValues.VALIDO]: { class: 'bg-success text-white', icon: 'fas fa-check' },
    [existeValues.INVALIDO]: { class: 'bg-danger text-white', icon: 'fas fa-times' }
}
export const statusClassFn = (status: 1 | 2 | 3) => {
    return classMap[status]
}