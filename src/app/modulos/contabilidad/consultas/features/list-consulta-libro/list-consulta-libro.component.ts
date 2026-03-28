import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { ConsultaContabilidadLibroService } from '@contabilidad/consultas/data-access/consulta-contabilidad-libro.service';
import { ConsultaContabilidadSaldoCuentaService } from '@contabilidad/consultas/data-access/consulta-contabilidad-saldo-cuenta.service';
import { CentroCostoAsientoDetalle } from '@contabilidad/consultas/models/centro-costo-asiento-detalle';
import { ConsultaContabilidadLibro } from '@contabilidad/consultas/models/consulta-contabilidad-libro';
import { ConsultaContabilidadSaldoCuenta } from '@contabilidad/consultas/models/consulta-contabilidad-saldo-cuenta';
import { datatableConsultasContabilidadCuenta, datatableConsultasContabilidadCuentaAsiento, datatableConsultasContabilidadCuentaMes, datatableConsultasContabilidadCuentaMesDetalle } from '@contabilidad/consultas/utils/datatable-cuenta';
import { datatableConsultasContabilidadLibro, datatableConsultasContabilidadLibro2, datatableConsultasContabilidadLibro3 } from '@contabilidad/consultas/utils/datatable-libro';
import { MantenerAsientoActionsService } from '@contabilidad/mantener-asiento/data-access/mantener-asiento-actions.service';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { RecursosService } from '@shared/data-access/recursos.service';
import { SITUACIONES } from '@shared/utils/general/constantes-contabilidad';
import { validaPeriodo } from '@shared/utils/general/validaciones';
import { handleEmptyResult, handleResource, showError, TABLE_EVENTS, ToastService, ButtonComponent, HeaderComponent, InputComponent, NavTabsComponent, TabItemComponent, TableUltimateComponent } from 'ng-components-tsi';

@Component({
  selector: 'app-list-consulta-libro',
  imports: [ButtonComponent, HeaderComponent, InputComponent, NavTabsComponent, TabItemComponent, TableUltimateComponent],
  templateUrl: './list-consulta-libro.component.html',
  styles: ``,
  animations: [fadeInOut]
})
export default class ListConsultaLibroComponent {

  private actions = inject(MantenerAsientoActionsService)
  private service = inject(ConsultaContabilidadLibroService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)

  title = `Visualiza saldos por libro`
  padding = 'pb-2'
  wlabel = 110
  periodo: number = this.recursos.getPeriodoActual()
  cuenta: string;
  descuenta: string;
  disabledCuenta: boolean = false;

  activeTab = signal<number>(1)
  dataTab = {
    'general': { title: 'Saldo por libro', active: 1 },
    'resumen': { title: 'Resumen por mes', active: 2 },
    'libro': { title: 'Detalle de libro', active: 3 },
    'asiento': { title: 'Detalle del asiento', active: 4 }
  } as const

  dataList = signal<ConsultaContabilidadLibro[]>([])
  haveData = computed(() => this.dataList().length > 0)
  header = datatableConsultasContabilidadLibro

  // SEGUNDO NIVEL
  selected = signal<ConsultaContabilidadLibro>(null)
  haveSelected = computed(() => !!this.selected())
  rxDetalle = handleResource(() => this.service.findAllLibroPeriodo(this.selected().libro, this.periodo), this.selected)
  lstDetalle = linkedSignal(() => this.rxDetalle.value() ?? [])
  haveDetalle = computed(() => this.lstDetalle().length > 0)
  headerDet = datatableConsultasContabilidadLibro2

  // TERCER NIVEL
  selected2 = signal<ConsultaContabilidadLibro>(null)
  haveSelected2 = computed(() => !!this.selected2())
  rxDetalle2 = handleResource(() => this.service.findAllLibroPeriodoMes(this.selected2().libro, this.periodo, this.selected2().mes), this.selected2)
  lstDetalle2 = linkedSignal(() => this.rxDetalle2.value() ?? [])
  haveDetalle2 = computed(() => this.lstDetalle2().length > 0)
  headerDetalle2 = datatableConsultasContabilidadLibro3

  // CUARTO NIVEL 
  selected3 = signal<CentroCostoAsientoDetalle>(null)
  haveSelected3 = computed(() => !!this.selected3())
  rxDetalle3 = handleResource(() => this.service.findAllLibroAsiento(this.selected3().libro, this.periodo, this.selected3().mes, this.selected3().asiento), this.selected3)
  lstDetalle3 = linkedSignal(() => this.rxDetalle3.value() ?? [])
  haveDetalle3 = computed(() => this.lstDetalle3().length > 0)
  headerDetalle3 = datatableConsultasContabilidadCuentaAsiento

  // LOGICA PARA BUSCAR
  valida = () => {
    if (!validaPeriodo(this.periodo)) return showError(this.toast, 'El periodo ingresado no es válido.')
    return true
  }

  search() {
    if (!this.valida()) return
    this.change(false)
    this.service.findAllLibro(this.periodo).subscribe({
      next: (res) => this.dataList.set(res),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  change = (value: boolean) => {
    if (value) return
    this.dataList.set([])
    this.selected.set(null)
    this.selected2.set(null)
    this.selected3.set(null)
    this.lstDetalle.set([])
    this.lstDetalle2.set([])
    this.lstDetalle3.set([])
    this.activeTab.set(1)
  }

  private readonly eventHandlers = {
    [TABLE_EVENTS.CLICK]: (data: ConsultaContabilidadLibro) => this.loadDetalle(data),
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers[usecase]
    handler?.(data)
  }

  loadDetalle = (data: ConsultaContabilidadLibro) => {
    this.selected.set(data)
    this.selected2.set(null)
    this.selected3.set(null)
  }
  // paso 2

  private readonly eventHandlers2 = {
    [TABLE_EVENTS.CLICK]: (data: ConsultaContabilidadLibro) => this.load2(data),
  }

  rowEvent2({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers2[usecase]
    handler?.(data)
  }

  load2 = (data: ConsultaContabilidadLibro) => {
    this.selected2.set(data)
    this.selected3.set(null)
  }

  // paso 3
  private readonly eventHandlers3 = {
    [TABLE_EVENTS.CLICK]: (data: CentroCostoAsientoDetalle) => this.load3(data),
    [TABLE_EVENTS.DOUBLE_CLICK]: (data: CentroCostoAsientoDetalle) => this.print(data),
  }
  rowEvent3({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers3[usecase]
    handler?.(data)
  }

  load3 = (data: CentroCostoAsientoDetalle) => this.selected3.set(data)

  print(data: CentroCostoAsientoDetalle) {
    const { libro, periodo, mes, asiento, situac } = data
    const safeSituac = situac || SITUACIONES.CONTABILIZADO
    if (safeSituac == SITUACIONES.CONTABILIZADO) {
      this.actions.impresionesAsiento(libro, periodo, mes, asiento, 1)
      return
    }
    this.actions.impresionesAsiento(libro, periodo, mes, asiento, 2)
  }

}
