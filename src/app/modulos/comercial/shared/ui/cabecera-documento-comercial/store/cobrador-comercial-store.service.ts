import { inject, Injectable, signal } from '@angular/core';
import { RecursosService } from '@shared/data-access/recursos.service';

@Injectable({
  providedIn: 'root'
})

export class CobradorComercialStoreService {

  private recursosService = inject(RecursosService)

  readonly cobradoresList = signal<any[]>([])
  readonly disabledCobrador = signal<boolean>(false)
  readonly nomCobrador = signal<string>(null)

  asignarCobradorByCodigo = (lista: any[], codigo: number) => {
    const encontrar = (lista ?? []).find(item => item.codcob == codigo)
    if (!encontrar) return
    this.nomCobrador.set(encontrar.nomcob)
    this.disabledCobrador.set(true)
  }

  getCobradores(): void {
    this.recursosService.getCobradores().subscribe({
      next: (res) => {
        const cobradoresActivos = (res ?? []).filter(c => c.swacti == 'S')
        this.cobradoresList.set(cobradoresActivos)
      },
      error: () => {
        this.cobradoresList.set([])
      }
    })
  }

  limpiarDatos(): void {
    this.disabledCobrador.set(false)
  }
}
