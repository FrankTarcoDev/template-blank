import { WritableSignal } from "@angular/core";

export function insertEAN<T>(sender: T, signal: WritableSignal<T[]>) {
  signal.update(before => [...before, sender])
}

export function updateEAN<T>(sender: T, predicate: (item: T) => boolean, signal: WritableSignal<T[]>) {
  signal.update(before => before.map(item => predicate(item) ? sender : item))
}
