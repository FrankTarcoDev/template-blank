import { DecimalPipe } from '@angular/common';
import { Component, computed, effect, inject, linkedSignal, ResourceStatus, signal, TemplateRef, viewChild } from '@angular/core';
import { CentroCostoService } from '@contabilidad/configuracion/centro-costo/data-access/centro-costo.service';
import { ConsultaContabilidadLibroService } from '@contabilidad/consultas/data-access/consulta-contabilidad-libro.service';
import { ConsultasContabilidadService } from '@contabilidad/consultas/data-access/consultas-contabilidad';
import { ConsultaContabilidadCentroCosto } from '@contabilidad/consultas/models/consulta-contabilidad-centro-costo';
import { datatableConsultasContabilidadCentroCosto, datatableConsultasContabilidadCentroCostoAsientoDetalle, datatableConsultasContabilidadCentroCostoCuentaDetalle, datatableConsultasContabilidadCentroCostoDetalle } from '@contabilidad/consultas/utils/datatable';
import { MantenerAsientoActionsService } from '@contabilidad/mantener-asiento/data-access/mantener-asiento-actions.service';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { RecursosService } from '@shared/data-access/recursos.service';
import { SITUACIONES } from '@shared/utils/general/constantes-contabilidad';
import { validaPeriodo } from '@shared/utils/general/validaciones';
import { ButtonComponent, handleResource, HeaderComponent, InputComponent, DobleInputComponent, showError, ToastService, handleEmptyResult, TableUltimateComponent, NavTabsComponent, TabItemComponent, TABLE_EVENTS, TableData } from "ng-components-tsi";
import { getNumeroMes } from 'shared-tsi';

@Component({
  selector: 'app-list-consulta-centro-costo',
  imports: [ButtonComponent, HeaderComponent, InputComponent, DobleInputComponent, TableUltimateComponent, NavTabsComponent, TabItemComponent, DecimalPipe],
  templateUrl: './list-consulta-centro-costo.component.html',
  styles: ``,
  animations: [fadeInOut]
})
export default class ListConsultaCentroCostoComponent {
  private serviceLibro = inject(ConsultaContabilidadLibroService)
  private service = inject(ConsultasContabilidadService)
  private actions = inject(MantenerAsientoActionsService)
  private recursos = inject(RecursosService)
  private ccostoService = inject(CentroCostoService)
  private readonly toast = inject(ToastService)

  title = 'Consulta centro de costo'
  wlabel = 110;
  padding = 'pb-2'

  periodo: number = this.recursos.getPeriodoActual();
  ccosto: string = ''
  desccosto: string = ''

  rxCcosto = handleResource(() => this.ccostoService.findAll())
  lstCcosto = computed(() => this.rxCcosto.value() ?? [])

  // PRIMER NIVEL
  dataList = signal<ConsultaContabilidadCentroCosto[]>([])
  haveData = computed(() => this.dataList().length > 0)
  header = datatableConsultasContabilidadCentroCosto

  // SEGUNDO NIVEL
  selected = signal<ConsultaContabilidadCentroCosto>(null)
  haveSelected = computed(() => !!this.selected())
  rxDetalle = handleResource(() => this.service.findAllByCentroCostoDetalle(this.periodo, this.ccosto, this.selected().tipgas), this.selected)
  lstDetalle = linkedSignal(() => this.rxDetalle.value() ?? [])
  haveDetalle = computed(() => this.lstDetalle().length > 0)
  headerDet = signal<TableData[]>(datatableConsultasContabilidadCentroCostoDetalle)
  
  link = viewChild<TemplateRef<any>>('link')

  // TERCER NIVEL
  selectedCuenta = signal<ConsultaContabilidadCentroCosto>(null)
  haveSelectedCuenta = computed(() => !!this.selectedCuenta())
  rxCuentaDetalle = handleResource(() => this.service.findAllByCentroCostoCuentaDetalle(this.periodo, this.ccosto, this.selectedCuenta().cuenta, this.selectedCuenta().mes), this.selectedCuenta )
  lstCuentaDetalle = linkedSignal(() => this.rxCuentaDetalle.value() ?? [])
  haveCuentaDetalle = computed(() => this.lstCuentaDetalle().length > 0)
  headerCuentaDetalle = datatableConsultasContabilidadCentroCostoCuentaDetalle

  // CUARTO NIVEL 
  selectedAsiento = signal<ConsultaContabilidadCentroCosto>(null)
  haveSelectedAsiento = computed(() => !!this.selectedAsiento())
  rxAsientoDetalle = handleResource(() => this.serviceLibro.findAllLibroAsiento(this.selectedAsiento().libro, this.periodo, this.selectedAsiento().mes, this.selectedAsiento().asiento), this.selectedAsiento )
  lstAsientoDetalle = linkedSignal(() => this.rxAsientoDetalle.value() ?? [])
  haveAsientoDetalle = computed(() => this.lstAsientoDetalle().length > 0)
  headerAsientoDetalle = datatableConsultasContabilidadCentroCostoAsientoDetalle

  activeTab = signal<number>(1)
  dataTab = {
    'general': { title: 'Resumen por centro costo', active: 1 },
    'venta': { title: 'Resumen por venta', active: 2 },
    'cuenta': { title: 'Detalle por cuenta', active: 3 },
    'asiento': { title: 'Detalle del asiento', active: 4 }
  } as const

  needLink = ['apertura','enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']
  constructor() {
    effect(() => {
      if(this.link()) {
        this.headerDet.update(current => current.map( col => ({...col, template: this.needLink.includes(col.fieldname) ? this.link() : null}) ))
      }
    })

    effect(() => {
      const hasError = this.rxCuentaDetalle.status() == ResourceStatus.Error
      if(hasError && this.haveSelectedCuenta()) {
        this.toast.error('Advertencia','No se encontraron detalles para la cuenta seleccionada.')
      }
    })
  }

  // LOGICA PARA BUSCAR
  valida = () => {
    if (!validaPeriodo(this.periodo)) return showError(this.toast, 'El periodo ingresado no es válido.')
    if (!this.desccosto) return showError(this.toast, 'Debe seleccionar un centro de costo valido.')
    return true
  }

  search() {
    if (!this.valida()) return
    this.change()
    this.service.findAllByCentroCosto(this.periodo, this.ccosto).subscribe({
      next: (res) => this.dataList.set(res),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  change = () => {
    this.dataList.set([])
    this.selected.set(null)
    this.selectedCuenta.set(null)
    this.selectedAsiento.set(null)
    this.lstDetalle.set([])
    this.lstCuentaDetalle.set([])
    this.lstAsientoDetalle.set([])
    this.activeTab.set(1)
  }

  // SIGUIENTE LOGICA, AL SELECCIONAR
  private readonly eventHandlers = {
    [TABLE_EVENTS.CLICK]: (data: ConsultaContabilidadCentroCosto) => this.loadDetalle(data),
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers[usecase]
    handler?.(data)
  }

  loadDetalle = (data:ConsultaContabilidadCentroCosto) => {
    this.selected.set(data)
    this.activeTab.set(2)
    this.selectedCuenta.set(null)
    this.selectedAsiento.set(null)
  }

  openDetalle(row:ConsultaContabilidadCentroCosto, mes:string) {
    const mesNumber = getNumeroMes(mes)
    this.selectedCuenta.set({...row, mes: mesNumber})
    this.selectedAsiento.set(null)
  }

  // SIGUIENTE LOGICA AL SELECCIONAR CUENTA
  private readonly eventHandlersCuenta = {
    [TABLE_EVENTS.CLICK]: (data: ConsultaContabilidadCentroCosto) => this.loadCuentaDetalle(data),
    [TABLE_EVENTS.DOUBLE_CLICK]: (data: ConsultaContabilidadCentroCosto) => this.print(data),
  }

  print(data:ConsultaContabilidadCentroCosto) {
    const {libro, periodo, mes, asiento, situac} = data
    const safeSituac = situac || SITUACIONES.CONTABILIZADO
    if (safeSituac == SITUACIONES.CONTABILIZADO) {
      this.actions.impresionesAsiento(libro, periodo, mes, asiento, 1)
      return
    }
    this.actions.impresionesAsiento(libro, periodo, mes, asiento, 2)
  }

  rowEventCuenta({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlersCuenta[usecase]
    handler?.(data)
  }

  loadCuentaDetalle = (data:ConsultaContabilidadCentroCosto) => this.selectedAsiento.set(data)

}
