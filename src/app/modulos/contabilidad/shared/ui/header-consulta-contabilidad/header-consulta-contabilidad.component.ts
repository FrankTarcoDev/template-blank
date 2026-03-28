import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, input, model, output, signal } from '@angular/core';
import { ListSituacionesComponent, InputComponent, CheckBoxComponent } from "ng-components-tsi";
import { allMeses, allMesesWithApertura } from 'shared-tsi';
import { dropdownAnimationV2, fadeInOut } from '../../../../../directivas/animaciones/fade-animation';
import { LibroContable } from '../../../configuracion/libros-contables/models/libro-contable.model';
import { SITUACIONES_CONTABILIDAD } from '../../utils/constantes';
import { ConsultaContabilidad } from '../../models/consulta-contabilidad';
import { DobleInputBuscarComponent } from "../../../../../shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { SIRELIST } from '../../../registro-compras/utils/constantes';
import { AreasResponse } from '../../../../configuracion/areas/models/areas-response';
import { LibrosContables } from '@contabilidad/mantener-asiento/utils/constantes';

export interface ConfigHeaderContabilidad{
  showFechas?:boolean
  showProveedor?:boolean
  showSire?:boolean
  showAsiento?:boolean
  showArea?:boolean
  disabledLibro?:boolean
  disabledMes?:boolean,
  showMesTodos?:boolean
}

@Component({
  selector: 'app-header-consulta-contabilidad',
  imports: [ListSituacionesComponent, InputComponent, NgClass, CheckBoxComponent, DobleInputBuscarComponent],
  templateUrl: './header-consulta-contabilidad.component.html',
  styles: ``,
  changeDetection:ChangeDetectionStrategy.OnPush,
  animations:[dropdownAnimationV2]
})
export class HeaderConsultaContabilidadComponent {

  indices = input<number[]>([0,1,2])
  withFiltro = input<boolean>(true)
  showCliente = input<boolean>(false)
  lstLibros = input<LibroContable[]>([])
  
  lstAreas = input<AreasResponse[]>([])
  isLibroDefault = input<boolean>(true)
  blurPeriodo = input<() => void>()

  padding = 'pb-1'
  wlabel = 85

  situacionesArray = input(SITUACIONES_CONTABILIDAD)
  sender = model<ConsultaContabilidad>()
  periodo = model<number>()
  libro = model<string>()
  mes = model<number>()

  lstMeses = computed(() => this.libro() == LibrosContables.ASIENTO_APERTURA ? this.lstApertura() : allMeses)
  todosFechas = true
  todosAsientos = true
  todosMeses = false

  disabledMes = model<boolean>(false)

  sireList = SIRELIST

  config = input<ConfigHeaderContabilidad>({showFechas:true,showProveedor:false, showSire:false, showArea:false, showAsiento:true, disabledLibro:false, disabledMes:false, showMesTodos:false})

  changeLib = output<void>()
  isLibroActivo = model<boolean>(true)
  disabledCliente = signal<boolean>(false)

  showMesTodos = computed(() => {
    const show = this.config().showMesTodos
    if(!show) return false
    if(!this.disabledCliente()) return false
    return true
  })

  constructor() {
    effect(() => {
      this.syncLibroActivo()
    })
  }

  lstApertura () {
    return allMesesWithApertura.filter(m => m.codigo == 0)
  }

  cleanAsiento () {
    this.sender().asiento = null
  }

  cleanFechas () {
    this.sender().fdesde = null
    this.sender().fhasta = null
  }
  syncLibroActivo () {
    const isActivo =this.lstLibros().find(l => l.codlib === this.libro())?.swacti == 'S';
    this.isLibroActivo.set(isActivo)
  }
}
