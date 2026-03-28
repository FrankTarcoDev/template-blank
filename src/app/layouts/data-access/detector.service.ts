import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})

export class DetectorService {

    private componenteActual = signal<string | null>(null)

    setComponente(componente: string) {
        this.componenteActual.set(componente)
    }

    getComponente() {
        return this.componenteActual.asReadonly()
    }
}