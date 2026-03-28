import { Component, computed, inject, input, model, output } from '@angular/core';
import { ConciliacionBancariaManagerService } from '@contabilidad/conciliacion-bancaria/data-access/conciliacion-bancaria-manager.service';
import { IConsultaConciliacion } from '@contabilidad/conciliacion-bancaria/models/IConsultaConciliacion';
import { Movimientos } from '@contabilidad/conciliacion-bancaria/models/movimientos.model';
import { TAB_TYPE } from '@contabilidad/conciliacion-bancaria/utils/constantes';
import { datatableMovimientosCB } from '@contabilidad/conciliacion-bancaria/utils/datatable';
import { DescargasContabilidadService } from '@contabilidad/shared/data-access/descargas-contabilidad.service';
import { ImpresionesContabilidadService } from '@contabilidad/shared/data-access/impresiones-contabilidad.service';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { TableUltimateComponent, DropdownMenuComponent, TableData, ButtonComponent, DropdownOption } from "ng-components-tsi";
import { firstValueFrom } from 'rxjs';
import { to } from 'shared-tsi';

@Component({
  selector: 'app-tab-movimientos-no-registrados',
  imports: [TableUltimateComponent, DropdownMenuComponent, ButtonComponent],
  animations:[fadeInOut],
  template: `
    <div>
      <app-button color="verde" icon="excel" texto="Exportar excel" (accion)="exportExcel()" [disabled]="!haveData()" />
    </div>

    @if (haveData()) {
      <app-table-ultimate @fadeInOut [rows]="dataList()" [columns]="header" [withFiltro]="true"
            [altoContainer]="458" [withDetails]="true" [activeMobileMode]="false">
            <ng-template #customActions let-row>
                <app-dropdown-menu [options]="opcionesDropdown(row)" />
            </ng-template>
    </app-table-ultimate>
    }
    
  `,
  styles: ``
})
export class TabMovimientosNoRegistradosComponent {

  private descargasContabilidad = inject(DescargasContabilidadService)
  private manager = inject(ConciliacionBancariaManagerService)
  private impresiones = inject(ImpresionesContabilidadService)

  header: TableData[] = datatableMovimientosCB.filter(col => col.fieldname != 'selected')
  dataList = input<Movimientos[]>([])
  haveData = computed(() => this.dataList().length > 0)

  search = model<IConsultaConciliacion>()
  reload = output<void>()

  readonly exportExcel = () => this.descargasContabilidad.downloadMovementsUnregisteredExcel(this.search())

  opcionesDropdown(item: Movimientos): DropdownOption[] {
    return [
      { text: 'Registrado por el banco', icon: 'check', action: () => this.markMovement(item) },
      { text: 'Imprimir asiento contabilizado', icon: 'imprimir', condition: !!item.asiento, action: () => this.impresiones.printAsientoContabilizadoPDF(item.libro, item.periodo, item.mes, item.asiento) }
    ]
  }

  async markMovement(item: Movimientos) {
    const { periodo, mes } = this.search()
    const [error, _result] = await to(firstValueFrom(this.manager.updateMovements(periodo, mes, item, TAB_TYPE.MOVIMIENTOS_NO_REGISTRADO_BANCO)))
    if (error) return
    this.reload.emit()
  }

}
