import { Component, inject } from '@angular/core';
import { DropdownMenuComponent, DropdownOption, FormateadorService, MdGenericoComponent, TableAdvanceOptimizadaComponent } from "ng-components-tsi";
import { ImpresionesContabilidadService } from '../../../../contabilidad/shared/data-access/impresiones-contabilidad.service';
import { PlanillaCxpImpresionesService } from '../../../planilla/planilla-shared/data-access/planilla-cxp-impresiones.service';
import { ImpresionesCxcService } from '../../../../cuenta-por-cobrar/planilla-shared/data-access/impresiones-cxc.service';
import { datatableDetalleCxC } from '../../../../cuenta-por-cobrar/consultas/estado-cuenta/utils/datatable';

@Component({
  selector: 'app-md-detalle-cuenta-pagar',
  imports: [MdGenericoComponent, TableAdvanceOptimizadaComponent, DropdownMenuComponent],
  template: `
    <app-md-generico [title]="title" type="5">

    <ng-template #body>
        <app-table-advance-optimizada [rows]="dataList" [columns]="tableHeader" [altoContainer]="250" titleTabla="Cuenta por pagar" >
            <ng-template #customActions let-row>
                @if (row.asiento) {
                    <app-dropdown-menu [options]="opcionesDropdown(row)" />
                }   
            </ng-template>
        </app-table-advance-optimizada>
    </ng-template>

</app-md-generico>
  `,
  styles: ``
})
export class MdDetalleCuentaPagarComponent {

  private readonly impresionesContabilidad = inject(ImpresionesContabilidadService)
  private readonly formatService = inject(FormateadorService)
  private readonly impresionesCxpService = inject(PlanillaCxpImpresionesService)
  private readonly impresionesCxcService = inject(ImpresionesCxcService)

  title = 'Cuentas por pagar'
  tableHeader = datatableDetalleCxC

  dataList: any[] = []

  opcionesDropdown(row: any): DropdownOption[] {
    return [
      {
        icon: 'imprimir',
        text: 'Imprimir asiento contabilizado',
        action: () => this.printAsientoContabilizado(row)
      },

      {
        icon: 'imprimir',
        text: 'Imprimir planilla',
        action: () => this.printDetalle(row)
      }
    ]
  }

  ngOnInit() {
    this.dataList = this.formatService.procesarLista(this.dataList, this.tableHeader)
  }

  printAsientoContabilizado(row: any) {
    const { libro, periodo, mes, asiento } = row
    this.impresionesContabilidad.printAsientoContabilizadoPDF(libro, periodo, mes, asiento)
  }

  printDetalle(row) {
    this.impresionesCxpService.printDetallePagarPDF(row.planilla)
  }

  printConstancia(row: any) {
    const { libro, periodo, mes, asiento } = row
    this.impresionesCxcService.printConstanciaPDF(libro, periodo, mes, asiento)
  }

}
