import { DecimalPipe } from '@angular/common';
import { Component, inject, input, model, output } from '@angular/core';
import { LibroContable } from '@contabilidad/configuracion/libros-contables/models/libro-contable.model';
import { CabeceraMantenerAsiento } from '@contabilidad/mantener-asiento/models/mantener-asiento-request';
import { SesionService } from 'core-tsi';
import { InputComponent, DobleInputComponent} from "ng-components-tsi";
import { allMesesWithApertura } from 'shared-tsi';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { TBancos } from '@configuracion/tbancos/models/tbancos';
import { FORM_CABECERA_ASIENTO } from '@contabilidad/mantener-asiento/utils/form-configuration';
import { FlujoCaja } from '@configuracion/flujo-caja/models/flujo-caja.model';
import { UnidadNegocio } from '@configuracion/unidad-negocio/models/unidad-negocio.model';

export interface ConfigHeaderRegistroContabilidad{
  showOperacion?: boolean;
  showBanco?: boolean;
  showGirara?:boolean;
  disabledDia?:boolean;
  showFlujocaja?:boolean;
  showUnidadNegocio?:boolean;
}

export const CONFIGURACION_DEFECTO_REGISTRO_CONTABILIDAD: ConfigHeaderRegistroContabilidad = {showOperacion:true, showBanco:true, showGirara:true, disabledDia:false, showFlujocaja:true, showUnidadNegocio:true}

@Component({
  selector: 'app-header-registro-contabilidad',
  imports: [InputComponent, DobleInputComponent, DecimalPipe, DobleInputBuscarComponent],
  templateUrl: './header-registro-contabilidad.component.html',
  styles: ``
})
export class HeaderRegistroContabilidadComponent {

  private readonly sesion = inject(SesionService)
  readonly lstLibros = input<LibroContable[]>([])

  readonly edit = input<boolean>(false)

  wlabel = 125;
  padding = 'pb-2'
  monedaList = this.sesion.getMonedas()
  mesesList = allMesesWithApertura
  lstBancos = input<TBancos[]>([])
  lstFlujos = input<FlujoCaja[]>([])
  lstUnidades = input<UnidadNegocio[]>([])
  
  sender = model<CabeceraMantenerAsiento>({})
  action = output<number>()

  haveFlujocaja = input<boolean>(false)
  count = input<number>(0)

  form = FORM_CABECERA_ASIENTO

  config = input<ConfigHeaderRegistroContabilidad>(CONFIGURACION_DEFECTO_REGISTRO_CONTABILIDAD)
  
  blurDia = () => {
    this.action.emit(1)
  }

}
