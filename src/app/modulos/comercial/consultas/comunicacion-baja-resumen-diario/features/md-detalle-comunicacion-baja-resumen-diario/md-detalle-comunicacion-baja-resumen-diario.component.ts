import { Component, inject, signal } from '@angular/core';
import { datatableDetalleComunicacionBajaResumenDiario } from '../../utils/datatable';
import { CellRendered, FormateadorService, MdGenericoComponent, TableAdvanceOptimizadaComponent } from 'ng-components-tsi';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';

@Component({
  selector: 'app-md-detalle-comunicacion-baja-resumen-diario',
  imports: [MdGenericoComponent, TableAdvanceOptimizadaComponent],
  template: `
    <app-md-generico [title]="isResumen()
            ? 'Detalle de resumen diario N° ' + dataList()[0]?.idres 
            : 'Detalle de comunicación de baja N° ' + dataList()[0]?.idbaj" type="5">
      <ng-template #body>
          <app-table-advance-optimizada [columns]="tableHeader" [rows]="dataList()" [withFiltro]="true" [altoContainer]="360"
              [rendered]="condicionesCeldas">
              <ng-template #customActions let-row>
                  <i class="fa fa-plus fs-6 px-2 py-2 my-1 rounded-2 text-secondary shadow-sm" [style.cursor]="'pointer'"
                      [title]="'Detalle documento'" (click)="detalleDocumento(row.numint)">
                  </i>
              </ng-template>
          </app-table-advance-optimizada>
      </ng-template>
    </app-md-generico>
  `
})

export class MdDetalleComunicacionBajaResumenDiarioComponent {

  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly formateadorService = inject(FormateadorService)

  dataList = signal<any[]>([])
  tableHeader = datatableDetalleComunicacionBajaResumenDiario

  isResumen = signal<boolean>(false)

  condicionesCeldas: CellRendered[] = [
    {
      matches: (col) => col == 'estado',
      render: (value) => {
        const mapEstado = {
          'A': 'Emitido',
          'F': 'Aceptado',
          'J': 'Rechazado',
          'O': 'Observado',
          'B': 'Baja'
        }
        return { text: mapEstado[value] }
      }
    }
  ]

  ngOnInit() {
    this.dataList.set(this.formateadorService.procesarLista(this.dataList(), this.tableHeader))
  }

  detalleDocumento(numint: number) {
    this.modalsComercialLogisticaService.openDetalleDocumento(numint)
  }
}
