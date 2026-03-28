import { Component, computed, inject, model } from '@angular/core';
import { DetalleLetra } from '@cuentas-cobrar/planilla/canjes-refinanciaciones/models/planilla-canjes.request';
import { datatableRegistroDetalleLetra, datatableRegistroDetalleLetraRenovacion } from '@cuentas-pagar/planilla/planilla-shared/utils/datatable-registros';
import { TableDetalleComponent } from '@shared/ui/tables/table-detalle/table-detalle.component';
import { AlertConfirmationService, DropdownMenuComponent, DropdownOption, ToastService } from 'ng-components-tsi';

@Component({
  selector: 'app-tab-detalle-letra',
  imports: [TableDetalleComponent,DropdownMenuComponent],
  templateUrl: './tab-detalle-letra.component.html'
})
export class TabDetalleLetraComponent {
  private toast = inject(ToastService)
  private alertConfirmationService = inject(AlertConfirmationService)
  dataLetra = model<DetalleLetra[]>([])
  contadorLetra = computed(() => this.dataLetra().length)
  tableHeaderLetra = datatableRegistroDetalleLetraRenovacion
  opcionesDropdownLetras(row: DetalleLetra): DropdownOption[] {
    return [
      {
        icon: 'eliminar',
        text: 'Eliminar',
        action: () => this.deleteRegistro(row)
      }
    ]
  }
  async deleteRegistro(row: DetalleLetra) {
    const result = await this.alertConfirmationService.mostrarModalConfirmacion({texto: '¿Estas seguro de eliminar el registro?', showTextarea: false})
    if (result) {
      this.dataLetra.update(after => {
        const filtrado = after.filter(col => col.item != row.item)
        return filtrado.map((fil, index) => ({ ...fil, item: index + 1 }))
      })
      this.toast.success('Exito', 'Se elimino correctamente')
    }
  }

}
