import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})

export class HeaderUiService {

    typeDocumento = signal<number>(null)
    numintDocumento = signal<number>(null)

    setTypeDocumento(value: number) {
        this.typeDocumento.set(value)
    }

    setNumintDocumento(value: number) {
        this.numintDocumento.set(value)
    }
}
