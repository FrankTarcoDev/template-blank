import { Component, computed, effect, inject, input, model, output, signal, TemplateRef, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConciliacionBancariaManagerService } from '@contabilidad/conciliacion-bancaria/data-access/conciliacion-bancaria-manager.service';
import { checkItemTable } from '@contabilidad/conciliacion-bancaria/helpers/checkItemTable';
import { mapMovimientosToUpdate } from '@contabilidad/conciliacion-bancaria/helpers/mapMovimientosToUpdate';
import { IConsultaConciliacion } from '@contabilidad/conciliacion-bancaria/models/IConsultaConciliacion';
import { Movimientos } from '@contabilidad/conciliacion-bancaria/models/movimientos.model';
import { TAB_TYPE } from '@contabilidad/conciliacion-bancaria/utils/constantes';
import { datatableMovimientosCB } from '@contabilidad/conciliacion-bancaria/utils/datatable';
import { ImpresionesContabilidadService } from '@contabilidad/shared/data-access/impresiones-contabilidad.service';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { DropdownMenuComponent, TableData, ButtonComponent, DropdownOption, ToastService, handleErrorsApi, AlertErrorService, CheckBoxComponent, TableUltimateComponent } from "ng-components-tsi";
import { firstValueFrom } from 'rxjs';
import { to } from 'shared-tsi';

@Component({
  selector: 'app-tab-movimientos',
  imports: [DropdownMenuComponent, FormsModule, ButtonComponent, CheckBoxComponent, TableUltimateComponent],
  templateUrl: './tab-movimientos.component.html',
  styles: ``,
  animations:[fadeInOut]
})
export class TabMovimientosComponent {
  private manager = inject(ConciliacionBancariaManagerService)
  private impresiones = inject(ImpresionesContabilidadService)
  private readonly toast = inject(ToastService)
  private readonly alertError = inject(AlertErrorService)

  header = signal<TableData[]>(datatableMovimientosCB)
  dataList = input<Movimientos[]>([])
  haveData = computed(() => this.dataList().length > 0)

  checkMovements = viewChild<TemplateRef<any>>('checkMovements')
  search = model<IConsultaConciliacion>()
  reload = output<void>()

  checkItems = signal<Map<number, boolean>>(new Map())
  countCheck = computed(() => this.checkItems().size)

  // helpList = [
  //   {codigo:1, descri: 'Conciliados'},
  //   {codigo:2, descri: 'Sin conciliar'},
  // ]

  // help: number = -1

  constructor() {
    effect(() => {
      if (this.checkMovements()) {
        this.setTable(this.checkMovements())
      }
    })
  }

  setTable = (check: TemplateRef<any>) => this.header.update(current => current.map(col => ({ ...col, template: col.fieldname == 'selected' ? check : null })))

  opcionesDropdown(item: Movimientos): DropdownOption[] {
    return [
      { text: 'No registrado por el banco', icon: 'check', action: () => this.markMovement(item) },
      { text: 'Imprimir asiento contabilizado', icon: 'imprimir', condition: !!item.asiento, action: () => this.impresiones.printAsientoContabilizadoPDF(item.libro, item.periodo, item.mes, item.asiento) }
    ]
  }

  add = (item: number, checked: boolean) => checkItemTable(this.checkItems, item, checked)

  async markMovement(item: Movimientos) {
    const { periodo, mes } = this.search()
    const [error, _result] = await to(firstValueFrom(this.manager.updateMovements(periodo, mes, item, TAB_TYPE.MOVIMIENTOS)))
    if (error) return
    this.reload.emit()
  }

  async save() {
    const items = mapMovimientosToUpdate(this.dataList(), this.checkItems());
    const [error, _result] = await to(firstValueFrom(this.manager.markMovements(items)));
    if(error)  {
      handleErrorsApi(error, this.alertError)
      return
    }
    this.checkItems.set(new Map())
    this.toast.success('Exito','Operación realizada con éxito');
    this.reload.emit()
  }

}
