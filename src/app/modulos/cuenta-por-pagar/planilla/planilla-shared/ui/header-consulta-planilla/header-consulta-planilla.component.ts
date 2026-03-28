import { ChangeDetectionStrategy, Component, computed, input, model, signal } from '@angular/core';
import { ListSituacionesComponent, InputComponent } from "ng-components-tsi";
import { allMeses } from 'shared-tsi';
import { ConsultaCxp } from '../../models/consulta-cxp';
import { situaciones } from '../../utils/constantes';
import { DobleInputBuscarComponent } from '../../../../../../shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { dropdownAnimationV2, fadeInOut } from '../../../../../../directivas/animaciones/fade-animation';
import { LibroContable } from '../../../../../contabilidad/configuracion/libros-contables/models/libro-contable.model';

@Component({
  selector: 'app-header-consulta-planilla',
  imports: [ListSituacionesComponent, InputComponent, DobleInputBuscarComponent],
  templateUrl: './header-consulta-planilla.component.html',
  styleUrl: './header-consulta-planilla.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [dropdownAnimationV2, fadeInOut]
})

export class HeaderConsultaPlanillaComponent {

  padding = 'pb-1'
  wlabel = 160

  indices = signal<number[]>([0, 1])
  situacionesArray = situaciones

  withFiltro = input<boolean>(true)
  claseFiltro = computed(() => this.withFiltro() ? 'abierto' : 'cerrado')
  lstLibros = input<LibroContable[]>([])
  showCliente = input<boolean>(false)

  mesesList = allMeses

  sender = model<ConsultaCxp>()
}
