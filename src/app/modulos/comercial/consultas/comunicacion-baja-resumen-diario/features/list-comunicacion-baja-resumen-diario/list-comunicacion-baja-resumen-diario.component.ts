import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { dropdownAnimationV2 } from '../../../../../../directivas/animaciones/fade-animation';
import { ButtonComponent, CheckBoxComponent, FormateadorService, handleEmptyResult, handleSuccessResult, HeaderComponent, InputComponent, ListOptionComponent, ListSituacionesComponent, RadioComponent, TableData, ToastService } from 'ng-components-tsi';
import { RecursosService } from '../../../../../../shared/data-access/recursos.service';
import { ItemGenerico, procesaSituaciones } from 'shared-tsi';
import { datatableComunicacionBaja, datatableResumenDiario } from '../../utils/datatable';
import { validationConsultComunicacionBajaResumenDiario } from '../../utils/validaciones';
import { DataComunicacionBajaResumenDiarioComponent } from '../data-comunicacion-baja-resumen-diario/data-comunicacion-baja-resumen-diario.component';
import { ComunicacionBajaResumenDiarioService } from '../../data-access/comunicacion-baja-resumen-diario.service';
import { ComunicacionBajaResumenDiarioFiltro } from '../../models/comunicacion-baja-resumen-diario-filtro.model';
import { ComunicacionBajaResponse, ResumenDiarioResponse } from '../../models/comunicacion-baja-resumen-diario-response.model';
import { keyComercial } from '../../../../shared/utils/constantes';
import { titleComercial, titleTableComercial } from '../../../../shared/helpers/obtener-titulo';

@Component({
  selector: 'app-list-comunicacion-baja-resumen-diario',
  imports: [HeaderComponent, ButtonComponent, ListSituacionesComponent, InputComponent, CheckBoxComponent, ListOptionComponent, DataComunicacionBajaResumenDiarioComponent],
  templateUrl: './list-comunicacion-baja-resumen-diario.component.html',
  animations: [dropdownAnimationV2]
})

export class ListComunicacionBajaResumenDiarioComponent {

  private comunicacionBajaResumenDiarioService = inject(ComunicacionBajaResumenDiarioService)

  private readonly formateadorService = inject(FormateadorService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)

  type = input<keyComercial>()

  title = computed(() => titleComercial(this.type()))
  titleTabla = computed(() => titleTableComercial(this.type()))

  padding = 'pb-1'
  wlabel = 50

  indices = signal<number[]>([])
  situacionesArray: ItemGenerico[] = [
    { codigo: 'A', descri: 'Emitido' },
    { codigo: 'F', descri: 'Aceptado' },
    { codigo: 'J', descri: 'Rechazado' },
    { codigo: 'O', descri: 'Observado' },
    { codigo: 'B', descri: 'Baja' }
  ]

  tiposComunicacionBajaRadioList: ItemGenerico[] = [
    { codigo: 1, descri: 'Comunicación de comprobantes de venta' },
    { codigo: 2, descri: 'Comunicación de retenciones' },
    { codigo: 3, descri: 'Comunicación de percepciones' }
  ]
  tiposResumenRadioList: ItemGenerico[] = [
    { codigo: 1, descri: 'Resumen diario de boletas' },
    { codigo: 2, descri: 'Resumen diario de notas de crédito' }
  ]

  sender = signal<ComunicacionBajaResumenDiarioFiltro>({
    estado: '',
    fgdesde: this.recursos.getFechaActual(),
    fghasta: this.recursos.getFechaActual(),
    fgenTodos: false,
    fedesde: this.recursos.getFechaActual(),
    fehasta: this.recursos.getFechaActual(),
    femiTodos: false,
    tipo: 1
  })

  dataList = signal<(ComunicacionBajaResponse | ResumenDiarioResponse)[]>([])
  tableHeader = computed(() => this.type() == keyComercial.RESUMEN_DIARIO ? datatableResumenDiario : datatableComunicacionBaja)

  withFiltro = signal<boolean>(true)
  claseFiltro = computed(() => this.withFiltro() ? 'abierto' : 'cerrado')
  altoContainer = computed(() => this.withFiltro() ? 438 : 224)
  haveData = computed(() => this.dataList().length > 0)

  isResumen = computed(() => this.type() == keyComercial.RESUMEN_DIARIO)

  constructor() {
    effect(() => {
      if (this.situacionesArray.length > 0) {
        const situaciones = this.situacionesArray.map(t => t.codigo)
        this.indices.set(procesaSituaciones(this.situacionesArray, situaciones))
      }
    })
  }

  validations() {
    return validationConsultComunicacionBajaResumenDiario(this.toast, this.sender())
  }

  findAll() {
    if (!this.validations()) return
    const service$ = this.isResumen()
      ? this.comunicacionBajaResumenDiarioService.findResumenDiario
      : this.comunicacionBajaResumenDiarioService.findComunicacionBaja

    service$.call(this.comunicacionBajaResumenDiarioService, this.sender()).subscribe({
      next: (res) => handleSuccessResult(this.dataList, this.withFiltro, res, false, this.tableHeader(), this.formateadorService),
      error: () => handleEmptyResult(this.dataList, this.withFiltro, this.toast)
    })
  }

  changeTodos(field: 'fgenTodos' | 'femiTodos') {
    const hoy = this.recursos.getFechaActual()
    const desdeKey = field == 'fgenTodos' ? 'fgdesde' : 'fedesde'
    const hastaKey = field == 'fgenTodos' ? 'fghasta' : 'fehasta'

    if (this.sender()[field]) {
      this.sender.set({ ...this.sender(), [desdeKey]: '', [hastaKey]: '' })
    } else {
      this.sender.set({ ...this.sender(), [desdeKey]: hoy, [hastaKey]: hoy })
    }
  }

  changeFechaFiltro(field: 'fgenTodos' | 'femiTodos', checked: boolean) {
    this.sender.set({ ...this.sender(), [field]: checked })
    this.changeTodos(field)
  }
}