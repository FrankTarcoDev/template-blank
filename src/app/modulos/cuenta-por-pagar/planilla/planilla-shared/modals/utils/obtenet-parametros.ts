import { keyCxp, mapDataTableModalCxp, mapLabelInterlocutor, mapTipoInterlocutor, mapTitleModalCxp } from "./constantes"

export function titleModalCxp(key: keyCxp) {
    return mapTitleModalCxp[key] ?? 'Titulo no especificado'
}

export function labelInterlocutor(key: keyCxp) {
    return mapLabelInterlocutor[key] ?? 'Titulo no especificado'
}

export function tipoInterlocutor(key: string) {
    return mapTipoInterlocutor[key] ?? 'Titulo no especificado'
}

export function dataTableModalCxp(key: keyCxp) {
    return mapDataTableModalCxp[key] ?? []
}

export function generarListaPeriodo(periodo: number): number[] {
    const lista: any[] = [];
    const yearsToSubtract = 4;
    const yearsToAdd = 4;

    for (let i = periodo - yearsToSubtract; i <= periodo + yearsToAdd; i++) {
        lista.push({ codigo: i, descri: i });
    }

    return lista;
}