import { Component, inject, signal } from '@angular/core';
import { InputComponent, MdGenericoComponent, TableAdvanceComponent, ToastService } from 'ng-components-tsi';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { RecursosService } from '../../../../../../shared/data-access/recursos.service';
import { datatableBusquedaComisiones } from '../../../mantenimiento/utils/datatable';
import { validationsBuscarComisiones } from '../../utils/validaciones';
import { ComisionesMensualesVendedorManagerService } from '@comercial/comisiones/mantenimiento/data-access/comisiones-mensuales-vendedor-manager.service';

@Component({
  selector: 'app-md-buscar-comisiones',
  imports: [MdGenericoComponent, InputComponent, TableAdvanceComponent],
  template: `
    <app-md-generico title="Búsqueda de comisiones" type="1" (continuar)="closeWithData()">
      <ng-template #body>
          <div class="col-6 col-sm-4">
              <app-input label="Periodo" type="number-integer" [wlabel]="80" [(value)]="periodo" [withBuscar]="true"
                  [maxLength]="4" (accion)="findAll()" />
          </div>
          <div class="pt-3">
              <app-table-advance [columns]="tableHeader" [rows]="dataList()" [identifier]="['id_periodo']"
                  [altoContainer]="60" (emitirRadio)="selectRow($event)" />
          </div>
      </ng-template>
    </app-md-generico>
  `
})

export class MdBuscarComisionesComponent {

  private comisionesMensualesVendedorManagerService = inject(ComisionesMensualesVendedorManagerService)

  private readonly modalService = inject(NgbActiveModal)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)

  dataList = signal<any[]>([])
  tableHeader = datatableBusquedaComisiones

  selectedRow = signal<any>(null)

  periodo: number = this.recursos.getPeriodoActual()
  mes: number = -1

  ngOnInit() {
    this.findAll()
  }

  validations(onlyPeriodo?: boolean) {
    const sender = { periodo: this.periodo, selectedRow: this.selectedRow() }
    return validationsBuscarComisiones(this.toast, sender, onlyPeriodo)
  }

  findAll() {
    if (!this.validations(true)) return
    this.comisionesMensualesVendedorManagerService.findPeriodoComision(this.periodo, this.mes).subscribe({
      next: (res) => {
        this.dataList.set(res)
      },
      error: () => {
        this.dataList.set([])
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
      }
    })
  }

  selectRow(result: any) {
    this.selectedRow.set(result)
  }

  closeWithData() {
    if (!this.validations()) return
    this.modalService.close(this.selectedRow())
  }
}
