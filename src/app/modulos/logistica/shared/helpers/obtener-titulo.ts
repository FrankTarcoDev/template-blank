import { keyLogistica, mapTitleLogistica, mapTitleTableLogistica } from "modulos/logistica/shared/utils/constantes"

export function titleLogistica(key: keyLogistica): string {
    return mapTitleLogistica[key] ?? 'Título no especificado'
}

export function titleTableLogistica(key: keyLogistica): string {
    return mapTitleTableLogistica[key] ?? 'Título no especificado'
}
