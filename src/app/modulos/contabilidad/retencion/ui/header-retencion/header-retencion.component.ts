import { Component, computed, input, model } from '@angular/core';
import { DobleInputComponent, InputComponent } from "ng-components-tsi";
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { RetencionStore } from '@contabilidad/retencion/models/retencion-store';
import { DocumentoResponse } from '@configuracion/documento/models/documento-response';
import { PlanCuentas } from '@archivos/plan-cuentas/models/plan-cuentas-model';
import { MANTENIMIENTO } from 'shared-tsi';

@Component({
  selector: 'app-header-retencion',
  imports: [DobleInputComponent, DobleInputBuscarComponent, InputComponent],
  templateUrl: './header-retencion.component.html',
  styles:``
})
export class HeaderRetencionComponent {

  mode = input<MANTENIMIENTO>(MANTENIMIENTO.REGISTRO)
  accountMode = computed(() => this.mode() == MANTENIMIENTO.CONTABILIZAR)
  disabled = computed(() => [MANTENIMIENTO.UPDATE, MANTENIMIENTO.CONTABILIZAR].includes(this.mode()))

  wlabel = 130
  sender = model<RetencionStore>({})
  lstSeries = input<DocumentoResponse[]>([])
  lstCuentas = input<PlanCuentas[]>([])
  lstMonedas = input<any[]>([])
  showNumero = input<boolean>(false)
  blurFemisi = input<() => void>();
  classContainer = input<string>('px-4');
  paddingBottom = input<string>('pb-2')

  

}
