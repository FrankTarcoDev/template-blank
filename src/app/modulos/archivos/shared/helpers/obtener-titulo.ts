import { keyArchivos, mapTitleArchivos, mapTitleTableArchivos } from '../utils/constantes'

export function titleArchivos(key: keyArchivos): string {
    return mapTitleArchivos[key] ?? 'Título no especificado'
}

export function titleTableArchivos(key: keyArchivos): string {
    return mapTitleTableArchivos[key] ?? 'Título no especificado'
}
