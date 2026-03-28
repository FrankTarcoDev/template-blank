import { Component, inject, signal } from '@angular/core';
import { SesionService } from 'core-tsi';
import { ResumenVentasFiltro } from '../models/registro-ventas-filtro.model';
import { validateSelection } from '@shared/utils/general/validaciones';
import { ButtonComponent, DobleInputComponent, InputComponent, ToastService } from 'ng-components-tsi';
import { allMeses, ItemGenerico } from 'shared-tsi';
import { ImpresionesComercialService } from '@comercial/shared/data-access/impresiones-comercial.service';

@Component({
  selector: 'app-resumen-ventas-compras',
  imports: [ButtonComponent, InputComponent, DobleInputComponent],
  templateUrl: './resumen-ventas-compras.component.html',
  styleUrl: './resumen-ventas-compras.component.scss'
})
export class ResumenVentasComprasComponent {
private sesion = inject(SesionService)
  private impresionesService = inject(ImpresionesComercialService)
  private toast = inject(ToastService)

  meses = signal<ItemGenerico[]>(allMeses)
  sucursales = signal<any[]>(this.sesion.getSucursales())

  mesActual = signal(new Date().getMonth() + 1)
  anioActual = signal(new Date().getFullYear())

  dataRequest = signal<ResumenVentasFiltro>({
    periodo: this.anioActual(),
    mes: this.mesActual(),
    codsuc: this.sesion.getSucursalSelected(),
    sucursalDescri: 'Todos'
  })

  validateInputs(): boolean {
    const validations = [
      {
        value: this.dataRequest().periodo,
        listName: 'periodo',
        validationType: 'periodLength' as const
      }
    ]
    return validateSelection(this.toast, validations)
  }

  imprimirResumenVentasPDF() {
    if (!this.validateInputs()) return

    const sucursalEncontrada = this.sucursales().find(s => s.codsuc == this.dataRequest().codsuc)
    if (sucursalEncontrada) {
      this.dataRequest.update((data) => ({
        ...data,
        sucursalDescri: sucursalEncontrada.sucursal
      }))
    }
    this.impresionesService.printResumenVentasPDF(this.dataRequest())
  }
}
