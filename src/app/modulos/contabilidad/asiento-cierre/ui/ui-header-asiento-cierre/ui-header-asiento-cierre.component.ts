import { Component, inject, input, model } from '@angular/core';
import { MODOS_TIPO_CAMBIO } from '@archivos/tipo-cambio/utils/constantes';
import { DobleInputComponent, ListOptionComponent } from "ng-components-tsi";
import { TripleInputComponent } from "@shared/ui/forms/inputs/triple-input/triple-input.component";
import { SesionService } from 'core-tsi';
import { ConsultaDiferenciaCambio } from '@contabilidad/ajuste-diferencia-cambio/shared/models/consulta-diferencia-cambio';

@Component({
  selector: 'app-ui-header-asiento-cierre',
  imports: [DobleInputComponent, TripleInputComponent, ListOptionComponent],
  templateUrl: './ui-header-asiento-cierre.component.html',
  styles: ``
})
export class UiHeaderAsientoCierreComponent {

  private sesion = inject(SesionService)

  wlabel = 180;
  padding = 'pb-1'

  sender = model<ConsultaDiferenciaCambio>({});
  lstTipoCambio = MODOS_TIPO_CAMBIO
  lstLibros = this.sesion.getValue<any[]>('tLibros', [])
  blurCambio = input<() => void>()
}
