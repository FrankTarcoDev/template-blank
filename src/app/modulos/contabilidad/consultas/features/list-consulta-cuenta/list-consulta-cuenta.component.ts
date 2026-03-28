import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { ButtonComponent, HeaderComponent, InputComponent, TabItemComponent, NavTabsComponent, ToastService, showError, handleEmptyResult, handleResource, TableData, TABLE_EVENTS, TableAgrupadaComponent } from "ng-components-tsi";
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { datatableConsultasContabilidadCuenta, datatableConsultasContabilidadCuentaAsiento, datatableConsultasContabilidadCuentaMes, datatableConsultasContabilidadCuentaMesDetalle } from '@contabilidad/consultas/utils/datatable-cuenta';
import { ConsultaContabilidadSaldoCuenta } from '@contabilidad/consultas/models/consulta-contabilidad-saldo-cuenta';
import { ConsultaContabilidadSaldoCuentaService } from '@contabilidad/consultas/data-access/consulta-contabilidad-saldo-cuenta.service';
import { validaPeriodo } from '@shared/utils/general/validaciones';
import { RecursosService } from '@shared/data-access/recursos.service';
import { SITUACIONES } from '@shared/utils/general/constantes-contabilidad';
import { MantenerAsientoActionsService } from '@contabilidad/mantener-asiento/data-access/mantener-asiento-actions.service';
import { fadeInOut } from '@directive/animaciones/fade-animation';

@Component({
  selector: 'app-list-consulta-cuenta',
  imports: [ButtonComponent, HeaderComponent, InputComponent, DobleInputBuscarComponent, TabItemComponent, NavTabsComponent, TableAgrupadaComponent],
  templateUrl: './list-consulta-cuenta.component.html',
  styles: `
  `,
  animations: [fadeInOut]
})
export default class ListConsultaCuentaComponent {
  private actions = inject(MantenerAsientoActionsService)
  private service = inject(ConsultaContabilidadSaldoCuentaService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)

  title = `Consulta de saldos de la cuenta`
  padding = 'pb-2'
  wlabel = 110
  periodo: number = this.recursos.getPeriodoActual()
  cuenta: string;
  descuenta: string;
  disabledCuenta: boolean = false;

  activeTab = signal<number>(1)
  dataTab = {
    'general': { title: 'Saldo por Cuenta', active: 1 },
    'resumen': { title: 'Resumen por Cuenta', active: 2 },
    'cuenta': { title: 'Detalle por cuenta', active: 3 },
    'asiento': { title: 'Detalle del asiento', active: 4 }
  } as const

  dataList = signal<ConsultaContabilidadSaldoCuenta[]>([])
  haveData = computed(() => this.dataList().length > 0)
  header = datatableConsultasContabilidadCuenta

  // SEGUNDO NIVEL
  selected = signal<ConsultaContabilidadSaldoCuenta>(null)
  haveSelected = computed(() => !!this.selected())
  rxDetalle = handleResource(() => this.service.findAllBySaldoCuentaMes(this.periodo, this.selected().mes, this.cuenta), this.selected)
  lstDetalle = linkedSignal(() => this.rxDetalle.value() ?? [])
  haveDetalle = computed(() => this.lstDetalle().length > 0)
  headerDet = datatableConsultasContabilidadCuentaMes

  // TERCER NIVEL
  selected2 = signal<ConsultaContabilidadSaldoCuenta>(null)
  haveSelected2 = computed(() => !!this.selected2())
  rxDetalle2 = handleResource(() => this.service.findAllBySaldoCuentaMesDetalle(this.periodo, this.selected2().mes, this.selected2().cuenta), this.selected2)
  lstDetalle2 = linkedSignal(() => this.rxDetalle2.value() ?? [])
  haveDetalle2 = computed(() => this.lstDetalle2().length > 0)
  headerDetalle2 = datatableConsultasContabilidadCuentaMesDetalle

  // CUARTO NIVEL 
  selected3 = signal<ConsultaContabilidadSaldoCuenta>(null)
  haveSelected3 = computed(() => !!this.selected3())
  rxDetalle3 = handleResource(() => this.service.findAllBySaldoCuentaAsiento(this.selected3().libro, this.periodo, this.selected3().mes, this.selected3().asiento), this.selected3)
  lstDetalle3 = linkedSignal(() => this.rxDetalle3.value() ?? [])
  haveDetalle3 = computed(() => this.lstDetalle3().length > 0)
  headerDetalle3 = datatableConsultasContabilidadCuentaAsiento

  // LOGICA PARA BUSCAR
  valida = () => {
    if (!validaPeriodo(this.periodo)) return showError(this.toast, 'El periodo ingresado no es válido.')
    if (!this.disabledCuenta) return showError(this.toast, 'Debe seleccionar una cuenta contable.')
    return true
  }

  search() {
    if (!this.valida()) return
    this.change(false)
    this.service.findAllBySaldoCuenta(this.periodo, this.cuenta).subscribe({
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
    [TABLE_EVENTS.CLICK]: (data: ConsultaContabilidadSaldoCuenta) => this.loadDetalle(data),
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers[usecase]
    handler?.(data)
  }

  loadDetalle = (data: ConsultaContabilidadSaldoCuenta) => {
    this.selected.set(data)
    this.selected2.set(null)
    this.selected3.set(null)
  }
  // paso 2

  private readonly eventHandlers2 = {
    [TABLE_EVENTS.CLICK]: (data: ConsultaContabilidadSaldoCuenta) => this.load2(data),
  }

  rowEvent2({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers2[usecase]
    handler?.(data)
  }

  load2 = (data: ConsultaContabilidadSaldoCuenta) => {
    this.selected2.set(data)
    this.selected3.set(null)
  }

  // paso 3
  private readonly eventHandlers3 = {
    [TABLE_EVENTS.CLICK]: (data: ConsultaContabilidadSaldoCuenta) => this.load3(data),
    [TABLE_EVENTS.DOUBLE_CLICK]: (data: ConsultaContabilidadSaldoCuenta) => this.print(data),
  }
  rowEvent3({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers3[usecase]
    handler?.(data)
  }

  load3 = (data: ConsultaContabilidadSaldoCuenta) => this.selected3.set(data)

  print(data: ConsultaContabilidadSaldoCuenta) {
    const { libro, periodo, mes, asiento, situac } = data
    const safeSituac = situac || SITUACIONES.CONTABILIZADO
    if (safeSituac == SITUACIONES.CONTABILIZADO) {
      this.actions.impresionesAsiento(libro, periodo, mes, asiento, 1)
      return
    }
    this.actions.impresionesAsiento(libro, periodo, mes, asiento, 2)
  }
}
