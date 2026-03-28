import { Injectable, signal } from '@angular/core';
import { handleByCodigo } from '../../../utils/funciones';

@Injectable({
  providedIn: 'any'
})

export class TransportistaLogisticaStoreService {

  readonly nomTransportista = signal<string>(null)
  readonly disabledTransportista = signal<boolean>(false)

  handleTransportistaByCodigo = (lista: any[], codigo: number) => {
    handleByCodigo(lista, codigo, 'codtra', this.nomTransportista, this.disabledTransportista)
  }

  cleanTransportista(): void {
    this.nomTransportista.set(null)
    this.disabledTransportista.set(false)
  }
}