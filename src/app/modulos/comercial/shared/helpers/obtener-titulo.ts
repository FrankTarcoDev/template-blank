import { keyComercial, mapTitleComercial, mapTitleTableComercial } from '../utils/constantes'

export function titleComercial(key: keyComercial): string {
    return mapTitleComercial[key] ?? 'Título no especificado'
}

export function titleTableComercial(key: keyComercial): string {
    return mapTitleTableComercial[key] ?? 'Título no especificado'
}
