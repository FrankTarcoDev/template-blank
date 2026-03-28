import { Component, effect, inject, model, signal } from '@angular/core';
import { GuiaInternaServiciosDespachoResponse } from '../../models/guia-interna-servicios-despacho-response.model';
import { MdGenericoComponent, TableDetalleComponent, ToastService } from 'ng-components-tsi';
import { ImpresionesLogisticaService } from '../../../shared/data-access/impresiones-logistica.service';
import { datatableBusquedaEtiquetas } from '../../utils/datatable';
import { GuiaInternaServiciosDespachoManagerService } from '../../data-access/guia-interna-servicios-despacho-manager.service';

@Component({
  selector: 'app-md-buscar-etiquetas',
  imports: [MdGenericoComponent, TableDetalleComponent],
  template: `
    <app-md-generico title="Búsqueda de etiquetas" type="3" (continuar)="printEtiquetas(selectItems())">
      <ng-template #body>
          <div class="mt-3">
              <app-table-detalle [columns]="tableHeader" [rows]="dataList()" [lastItemDisabled]="false"
                  [(deleteItems)]="selectItems" [withCheckbox]="true" />
          </div>
      </ng-template>
    </app-md-generico>
  `
})

export class MdBuscarEtiquetasComponent {

  private guiaInternaServiciosDespachoManagerService = inject(GuiaInternaServiciosDespachoManagerService)

  private readonly impresionesLogisticaService = inject(ImpresionesLogisticaService)
  private readonly toast = inject(ToastService)

  dataList = signal<any[]>([])
  tableHeader = datatableBusquedaEtiquetas
  selectItems = signal<any[]>([])

  numint = model<number>(0)

  constructor() {
    effect(() => {
      if (this.numint() > 0) this.findAll(this.numint())
    })
  }

  findAll(numint: number) {
    this.guiaInternaServiciosDespachoManagerService.findEtiquetas(numint).subscribe({
      next: (res) => { this.dataList.set(res) },
      error: () => { this.dataList.set([]), this.toast.warning('Advertencia', 'No se encontraron resultados.') }
    })
  }

  printEtiquetas(data: number[]) {
    if (!data || data.length == 0) {
      this.toast.warning('', 'Debe seleccionar un elemento de la lista de etiquetas.')
      return
    }
    const selectedData: GuiaInternaServiciosDespachoResponse[] = data.map(i => this.dataList()[i])
    this.impresionesLogisticaService.printEtiquetasPDF(selectedData)
  }
}