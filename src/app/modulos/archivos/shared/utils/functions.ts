import { WritableSignal } from "@angular/core"

export function getMaxLengthDocumento(tident: string): number {
    const tipo = tident
    const longitudes: { [key: string]: number } = {
        '01': 8,
        '04': 10,
        '06': 11,
        '07': 10
    }
    return longitudes[tipo] || 20
}

export function insertDetalle<T>(sender: T, signal: WritableSignal<T[]>) {
    signal.update(before => [...before, sender])
}

export function updateDetalle<T>(sender: T, predicate: (item: T) => boolean, signal: WritableSignal<T[]>) {
    signal.update(before => before.map(item => predicate(item) ? sender : item))
}
