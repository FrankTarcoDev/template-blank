import { Component, inject } from '@angular/core';
import { DropdownMenuComponent, DropdownOption, MdGenericoComponent, TableAdvanceComponent } from 'ng-components-tsi';
import { ImpresionesContabilidadService } from '../../../../../contabilidad/shared/data-access/impresiones-contabilidad.service';
import { PlanillaCxpImpresionesService } from '../../../../../cuenta-por-pagar/planilla/planilla-shared/data-access/planilla-cxp-impresiones.service';
import { ImpresionesCxcService } from '../../../../planilla-shared/data-access/impresiones-cxc.service';
import { EnviarCorreoActionService } from '../../../../../../shared/data-access/enviar-correo-action.service';
import { datatableDetalleCxC } from '../../utils/datatable';
import { EnvioCorreoRequest } from '../../../../../../shared/models/envio-correo/envio-correo.request';

@Component({
  selector: 'app-md-detalle-cuenta-por-cobrar',
  imports: [TableAdvanceComponent, MdGenericoComponent, DropdownMenuComponent],
  template: `
    <app-md-generico [title]="title" type="5">
    <ng-template #body>
        <app-table-advance [rows]="dataList" [columns]="tableHeader">
            <ng-template #customActions let-row>
                @if (row.asiento) {
                    <app-dropdown-menu [options]="opcionesDropdown(row)" />
                }   
            </ng-template>
        </app-table-advance>
    </ng-template>

</app-md-generico>
  `,
  styles: ``
})
export class MdDetalleCuentaPorCobrarComponent {

  private impresionesContabilidadService = inject(ImpresionesContabilidadService)
  private impresionesCxpService = inject(PlanillaCxpImpresionesService)
  private impresionesCxcService = inject(ImpresionesCxcService)
  private enviarCorreoActionService = inject(EnviarCorreoActionService)

  title = 'Cuentas por cobrar'
  tableHeader = datatableDetalleCxC

  dataList: any[] = []
  libroCobrar = [
    "16", "06", "68", "12", "21", "25", "26",
    "31", "35", "36", "37", "38", "64", "65",
    "66", "67", "69"
  ];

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
      },

      {
        icon: 'imprimir',
        text: 'Imprimir constancia',
        action: () => this.printConstancia(row)
      },

      {
        icon: 'correo',
        text: 'Enviar por correo',
        action: () => this.enviarCorreo(row)
      }
    ]
  }

  printAsientoContabilizado(row: any) {
    const { libro, periodo, mes, asiento } = row
    this.impresionesContabilidadService.printAsientoContabilizadoPDF(libro, periodo, mes, asiento)
  }

  printDetalle(row) {
    if (this.libroCobrar.includes(row.libro)) {
      this.impresionesCxcService.printPlanillaPDF(row.planilla)
      return
    }
    this.impresionesCxpService.printDetallePagarPDF(row.planilla)
  }

  printConstancia(row: any) {
    const { libro, periodo, mes, asiento } = row
    this.impresionesCxcService.printConstanciaPDF(libro, periodo, mes, asiento)
  }

  enviarCorreo(row: any) {
    const { libro, periodo, mes, asiento } = row
    const sender: EnvioCorreoRequest = {
      periodo,
      mes,
      libro,
      asiento
    }
    this.enviarCorreoActionService.enviarCxc(sender)
  }

}
