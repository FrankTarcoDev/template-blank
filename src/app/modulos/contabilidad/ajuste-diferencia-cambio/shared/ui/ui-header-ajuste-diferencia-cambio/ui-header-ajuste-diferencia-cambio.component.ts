import { Component, inject, input, model } from '@angular/core';
import { InputComponent, DobleInputComponent } from "ng-components-tsi";
import { TripleInputComponent } from "@shared/ui/forms/inputs/triple-input/triple-input.component";
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { ConsultaDiferenciaCambio } from '@contabilidad/ajuste-diferencia-cambio/shared/models/consulta-diferencia-cambio';
import { SesionService } from 'core-tsi';
import { TipoAnalitica } from '@contabilidad/configuracion/tipos-analitica/models/tipo-analitica.model';

export interface ConfiguracionUiDiferenciaCambio {
  showCodtana?:boolean;
  showCliente?:boolean;
  disabledMoneda?:boolean;
  showTcambio?:boolean
}

@Component({
  selector: 'app-ui-header-ajuste-diferencia-cambio',
  imports: [InputComponent, DobleInputComponent, TripleInputComponent, DobleInputBuscarComponent],
  templateUrl: './ui-header-ajuste-diferencia-cambio.component.html',
  styles: ``
})
export class UiHeaderAjusteDiferenciaCambioComponent {

  private sesion = inject(SesionService)

  wlabel = 120
  padding = 'pb-2'

  sender = model<ConsultaDiferenciaCambio>({});
  lstLibros = this.sesion.getValue<any[]>('tLibros', [])
  lstMonedas = input<any[]>(this.sesion.getMonedas().filter(m => m.codmon != 'PEN')) 
  lstAnalitica = input<TipoAnalitica[]>([])
  blurCambio = input<() => void>()
  blurFecha = input<() => void>()

  config = input<ConfiguracionUiDiferenciaCambio>({ showCodtana: true, showCliente: true, showTcambio:true, disabledMoneda: false })
}
