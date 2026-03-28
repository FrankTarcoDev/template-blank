import { WritableSignal } from "@angular/core"

export interface ClienteDetalleStrategy<T = any> {
    codcli: WritableSignal<string | null>;
    data: WritableSignal<T[]>
    openRegister(): void
    openUpdate(row: T): void
    delete(row: T): void
    opcional?(row: T): void
}