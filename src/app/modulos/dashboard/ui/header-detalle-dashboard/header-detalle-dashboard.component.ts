import { Component, input, model, output } from '@angular/core';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { ButtonComponent, InputComponent } from "ng-components-tsi";
import { allMeses } from 'shared-tsi';

export interface DataHeaderDetalleDashboard {
  codcli?: string
  descli?: string
  periodo?: number
  mes?: number
  disabled?: boolean
}

@Component({
  selector: 'app-header-detalle-dashboard',
  imports: [ButtonComponent, InputComponent, DobleInputBuscarComponent],
  templateUrl: './header-detalle-dashboard.component.html'
})

export class HeaderDetalleDashboardComponent {

  wlabel = 100
  padding = 'pb-1'

  mesesList = allMeses

  sender = model<DataHeaderDetalleDashboard>({ periodo: -1, mes: -1 })
  search = output<void>()

  withCliente = input<boolean>(false)
  withProveedor = input<boolean>(false)
}
