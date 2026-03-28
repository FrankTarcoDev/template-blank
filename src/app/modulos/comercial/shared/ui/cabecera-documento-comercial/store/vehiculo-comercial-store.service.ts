import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class VehiculoStoreComercialService {

  readonly disabledVehiculo = signal<boolean>(false)
  readonly nomVehiculo = signal<string>(null)

  asignarVehiculoByCodigo = (lista: any[], codigo: number) => {
    const encontrar = (lista ?? []).find(item => item.codveh == codigo)
    if (!encontrar) return
    this.nomVehiculo.set(encontrar.descri)
    this.disabledVehiculo.set(true)
  }

  limpiarDatos(): void {
    this.disabledVehiculo.set(false)
  }
}
