import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class TransportistaComercialStoreService {

  readonly disabledTransportista1 = signal<boolean>(false)
  readonly disabledTransportista2 = signal<boolean>(false)

  readonly nomTransportista = signal<string>(null)
  readonly nomTransportista2 = signal<string>(null)

  asignarTransportistaByCodigo = (lista: any[], codigo: number, key: number) => {
    const encontrar = (lista ?? []).find(item => item.codtra == codigo)
    if (!encontrar) return
    if (key == 1) {
      this.nomTransportista.set(encontrar.descri)
      this.disabledTransportista1.set(true)
      return
    }
    this.nomTransportista2.set(encontrar.descri)
    this.disabledTransportista2.set(true)
  }

  limpiarDatos(): void {
    this.disabledTransportista1.set(false)
    this.disabledTransportista2.set(false)
    this.nomTransportista.set(null)
    this.nomTransportista2.set(null)
  }
}
