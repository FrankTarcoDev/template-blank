import { Component, computed, inject, input, model } from '@angular/core';
import { PlanillaBancoTipo } from '@cuentas-cobrar/planilla-bancos/utils/constantes';
import { ModalsCxcService } from '@cuentas-cobrar/planilla-shared/data-access/modals-cxc.service';
import { CabeceraPlanilla } from '@cuentas-cobrar/planilla-shared/models/datasender';
import { DetalleDeposito } from '@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request';
import { procesarOperacion } from '@cuentas-cobrar/planilla/cobranza/utils/planilla-cobranza-mappers';
import { datatableRegistroDetalleOperacion } from '@cuentas-pagar/planilla/planilla-shared/utils/datatable-registros';
import { TableDetalleComponent } from '@shared/ui/tables/table-detalle/table-detalle.component';
import { AlertConfirmationService, ButtonComponent, DropdownMenuComponent, DropdownOption, ToastService } from 'ng-components-tsi';
import { keyCxc } from '../utils/constantes';

@Component({
  selector: 'app-tab-detalle-operaciones',
  imports: [TableDetalleComponent,ButtonComponent,DropdownMenuComponent],
  templateUrl: './tab-detalle-operaciones.component.html'
})
export class TabDetalleOperacionesComponent {
  private modalsCxcService = inject(ModalsCxcService)
  private alertConfirmationService = inject(AlertConfirmationService)
  private toast = inject(ToastService)
  dataSender = input<CabeceraPlanilla>(null)
  dataOperacion = model<DetalleDeposito[]>([])
  contadorOperacion = computed(() => this.dataOperacion().length)
  tableHeaderOpera = datatableRegistroDetalleOperacion
  hasReferenciaSimple = input<boolean>(true)
  keyDocumento = input<PlanillaBancoTipo | keyCxc>(null)
  nombreBoton = computed(() => {
    if(this.keyDocumento() == PlanillaBancoTipo.INGRESO_DOCUMENTOS){
      return 'Depósito'
    }
    if(this.keyDocumento() == PlanillaBancoTipo.CARGO_DOCUMENTO){
      return 'Cargo'
    }
    return 'Operación'
  })
  opcionesDropdownOperaciones(row: DetalleDeposito): DropdownOption[] {
    return [
      {
        icon: 'editar',
        text: 'Modificar',
        action: () => this.openOperacion(row)
      },

      {
        icon: 'eliminar',
        text: 'Eliminar',
        action: () => this.deleteOperacion(row)
      }
    ]
  }
  openOperacion(data?: DetalleDeposito) {
    const isEdit = data ? true : false
    this.modalsCxcService.openOperacion<DetalleDeposito>(
      this.dataSender(),
      (result: DetalleDeposito) => {
        if (isEdit) {
          this.dataOperacion.update(after => after.map(row => row.item == result.item ? procesarOperacion(result, this.contadorOperacion(), this.dataSender) : row))
          return
        }
        const data = procesarOperacion(result, this.contadorOperacion(), this.dataSender)
        this.dataOperacion.update(after => [...after, data])
      },
      data,
      this.hasReferenciaSimple()
    )
  }

  async deleteOperacion(row: DetalleDeposito) {
    const result = await this.alertConfirmationService.mostrarModalConfirmacion({texto: '¿Estas seguro de eliminar la operación?', showTextarea: false})
    if (result) {
      this.dataOperacion.update(after => {
        const filtrado = after.filter(col => col.item != row.item)
        return filtrado.map((fil, index) => ({ ...fil, item: index + 1 }))
      })
      this.toast.success('Exito', 'Se elimino correctamente')
    }
  }
}
