import { Component, inject, input, model } from '@angular/core';
import { ClienteResponse } from '@cliente/mantenimiento/models/cliente-response.model';
import { creditosCliente, FACTORES } from 'shared-tsi';
import { InputComponent, InputRadioComponent } from 'ng-components-tsi';
import { SesionService } from 'core-tsi';

@Component({
  selector: 'app-tab-cliente-creditos',
  imports: [InputRadioComponent, InputComponent],
  templateUrl: './tab-cliente-creditos.component.html'
})

export class TabClienteCreditosComponent {

  private readonly sesion = inject(SesionService)

  isUpdate = input<boolean>(false)

  creditoList = creditosCliente

  padding = 'pt-2'
  wlabel = 100

  data = model<ClienteResponse>({})

  monedaFactor = this.sesion.getFactorByKey(FACTORES.tipoDeMonedaDeLimiteDeCredito.key) ?? 'PEN'

  cleanObserv(value: number) {
    if (value == 1) {
      this.data().obslimcre = ''
    }
  }
}
