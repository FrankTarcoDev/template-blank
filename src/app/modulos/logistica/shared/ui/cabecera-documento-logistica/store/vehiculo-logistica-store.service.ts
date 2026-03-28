import { Injectable, signal } from '@angular/core';
import { handleByCodigo } from 'modulos/logistica/shared/utils/funciones';

@Injectable({
  providedIn: 'any'
})

export class VehiculoLogisticaStoreService {

  readonly nomVehiculo = signal<string>(null)
  readonly disabledVehiculo = signal<boolean>(false)

  handleVehiculoByCodigo = (lista: any[], codigo: number) => {
    handleByCodigo(lista, codigo, 'codveh', this.nomVehiculo, this.disabledVehiculo)
  }

  cleanVehiculo(): void {
    this.nomVehiculo.set(null)
    this.disabledVehiculo.set(false)
  }
}