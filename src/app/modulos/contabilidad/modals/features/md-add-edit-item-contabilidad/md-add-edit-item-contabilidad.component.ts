import { Component, computed, effect, inject, signal } from '@angular/core';
import { MdGenericoComponent, DobleInputComponent, InputComponent, handleResource, ButtonComponent, ToastService, TabItemComponent, NavTabsComponent } from "ng-components-tsi";
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { cleanNumber, dhList, FACTORES, formatNumber, validaArray } from 'shared-tsi';
import { GASTOS_VINCULADOS } from '@contabilidad/shared/utils/constantes';
import { MedioPagoService } from '@configuracion/medio-pago/data-access/medio-pago.service';
import { SesionService } from 'core-tsi';
import { PlanCuentasRecursosService } from '@archivos/plan-cuentas/data-access/plan-cuentas-recursos.service';
import { DetalleMantenerAsiento } from '@contabilidad/mantener-asiento/models/mantener-asiento-request';
import { PlanCuentas } from '@archivos/plan-cuentas/models/plan-cuentas-model';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { DecimalPipe, NgTemplateOutlet } from '@angular/common';
import { TipoCambioAutomaticoService } from '@archivos/tipo-cambio/data-access/tipo-cambio-automatico.service';
import { UiFiltroAddItemContabilidadComponent } from "@contabilidad/modals/ui/ui-filtro-add-item-contabilidad/ui-filtro-add-item-contabilidad.component";
import { ModalsContabilidadService } from '@contabilidad/modals/data-access/modals-contabilidad.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { cleanRegistroItemMantenerAsiento } from '@contabilidad/modals/helper/fn-clean-item';
import { validaFormItemMantenerAsiento } from '@contabilidad/modals/helper/fn-valida-form';
import { calcularTipoCambio } from '@contabilidad/shared/utils/fn-calculate-tcambio';
import { TProyectosService } from '@contabilidad/configuracion/proyectos/data-access/tproyectos.service';
import { CentroCostoService } from '@contabilidad/configuracion/centro-costo/data-access/centro-costo.service';
import { CentroCostoResponse } from '@contabilidad/configuracion/centro-costo/models/centro-costo-response.model';
import { ConfigReferenciaContable, UiReferenciaContableComponent } from "@contabilidad/shared/ui/ui-referencia-contable/ui-referencia-contable.component";
import { Cliente } from '@archivos/cliente/mantenimiento/models/cliente.model';
import { ReferenciaContableStore } from '@contabilidad/shared/store/referencia-contable.store';
import { ContabilidadRegComprasStore } from '@contabilidad/registro-compras/features/register-registro-compras/store/contabilidad-reg-compras.store';
import { IContabilidad } from '@contabilidad/shared/models/contabilidad.store.interface';
import { mapToIContabilidad } from '@contabilidad/modals/helper/mapToIContabilidad';

@Component({
  selector: 'app-md-add-edit-item-contabilidad',
  imports: [MdGenericoComponent, DobleInputComponent, InputComponent, DobleInputBuscarComponent, ButtonComponent, UiFiltroAddItemContabilidadComponent, TabItemComponent, NavTabsComponent, NgTemplateOutlet, UiReferenciaContableComponent],
  templateUrl: './md-add-edit-item-contabilidad.component.html',
  styles: ``,
  animations: [fadeInOut],
  providers: [ReferenciaContableStore, ContabilidadRegComprasStore]
})
export class MdAddEditItemContabilidadComponent {

  private readonly medioPagoService = inject(MedioPagoService)
  private readonly sesion = inject(SesionService)
  private readonly planCuentasRecursosService = inject(PlanCuentasRecursosService)
  private readonly tipoCambioAutomatico = inject(TipoCambioAutomaticoService)
  private readonly tProyectosService = inject(TProyectosService)
  private readonly centroCostosService = inject(CentroCostoService)
  private readonly modalsContabilidadService = inject(ModalsContabilidadService)
  private readonly decimalPipe = inject(DecimalPipe)
  private readonly modalService = inject(NgbActiveModal)
  readonly referencia = inject(ReferenciaContableStore)
  readonly store_contabilidad = inject(ContabilidadRegComprasStore)
  private readonly toast = inject(ToastService)

  padding = 'pb-2'
  wlabel = 120

  isEdit = signal(false)
  title = computed(() => this.isEdit() ? 'Modificar item' : 'Nuevo item')
  typeModal = computed(() => this.isEdit() ? '6' : '4')

  sender: DetalleMantenerAsiento = {
    dh: 'D',
    swgasoper: 2
  }

  usedDetalle: DetalleMantenerAsiento[] = []

  monedaList = this.sesion.getMonedas()
  dhList = dhList
  gastosList = GASTOS_VINCULADOS

  // cuentaSignal = signal<PlanCuentas | null>(null)
  // ccostoSignal = signal<CentroCostoResponse | null>(null)

  enableReferencia = computed(() => !!this.store_contabilidad.cuentaSignal()?.docori)
  // enableCcosto = computed(() => this.cuentaSignal()?.ccosto == 'S')
  // enableSubccosto = computed(() => this.ccostoSignal()?.succcosto == 'S')
  // enableProyecto = computed(() => this.cuentaSignal()?.proyec == 'S')

  enableValidationRC = computed(() => this.store_contabilidad.cuentaSignal()?.cuenta?.startsWith('6') ?? false)
  enabledReferenciaContable = this.sesion.getFactorByKey(FACTORES.requiereReferenciaContable.key)

  rxMediosPago = handleResource(() => this.medioPagoService.getMediosPago())
  lstMedioPago = computed(() => this.rxMediosPago.value() ?? [])

  rxColumnaCompras = handleResource(() => this.planCuentasRecursosService.findAllColumnaCompras())
  lstColumnaCompras = computed(() => this.rxColumnaCompras.value() ?? [])

  rxCuentas = handleResource(() => this.planCuentasRecursosService.findAll())
  lstCuentas = computed(() => this.rxCuentas.value() ?? [])

  rxProyectos = handleResource(() => this.tProyectosService.findAll())
  lstProyectos = computed(() => this.rxProyectos.value() ?? [])

  rxCentroCostos = handleResource(() => this.centroCostosService.findAll())
  lstCcosto = computed(() => this.rxCentroCostos.value() ?? [])

  activeTab = signal<number>(1)
  dataTab = signal<any>({
    general: { title: 'Datos generales', active: 1 },
    referencia: { title: 'Referencia contable', active: 2 }
  })

  configReferencia: ConfigReferenciaContable = { showTrans: true, showVeh: true, showDirecc: true, showDescri: false }

  constructor() {
    effect(() => {
      if (this.isEdit() && validaArray(this.lstCuentas())) {
        const cuenta = this.lstCuentas().find(c => c.cuenta == this.sender.cuenta)
        // this.cuentaSignal.set(cuenta)
        this.store_contabilidad.onCuenta(cuenta)
        this.sender.descuenta = cuenta ? cuenta.nombre : this.sender.descuenta
        // AQUI RECIEN ASIGNO EL INIT PARA CONTABILIDAD
        this.store_contabilidad.initData(mapToIContabilidad(this.sender))
      }
      if (this.isEdit() && validaArray(this.lstCcosto())) {
        const ccosto = this.lstCcosto().find(c => c.codigo == this.sender.ccosto)
        this.store_contabilidad.onCcosto(ccosto)
      }
    })
  }

  ngOnInit() {
    if (this.isEdit()) {
      this.initReferenciaContable()
      return
    }
    this.handleMoneda()
  }

  async initReferenciaContable() {
    if (this.enabledReferenciaContable) {
      const { codclir, codenv, codtra, destra, codveh, desveh, refere, disabledTra, disabledVeh } = this.sender
      await this.referencia.setCliente(codclir, true)
      this.referencia.setAllData({ codenv, codtra, destra, codveh, desveh, refere, disabledVeh, disabledTra })
    }
  }

  mapToDataValidar():DetalleMantenerAsiento {
    const {disabledCuenta, disabledCCosto, disabledSubcco, disabledProyec, cuenta} = this.store_contabilidad.sender()
    return {...this.sender, disabledCuenta, disabledCCosto, disabledSubcco, disabledProyec, cuenta }
  }

  openReferencia(simple: boolean = true) {
    const send = this.mapToDataValidar()
    const valida = validaFormItemMantenerAsiento(send, this.store_contabilidad.enableCcosto(), this.store_contabilidad.enableSubccosto(), this.store_contabilidad.enableProyecto(),
      this.enableValidationRC(), this.enabledReferenciaContable, this.referencia.sender(), this.toast, true)
    if (!valida) return
    this.modalsContabilidadService.openReferenciaContabilidad(simple, (data: any) => this.handleReferencia(data), send, this.usedDetalle)
  }

  handleReferencia(result: { data: DetalleMantenerAsiento | DetalleMantenerAsiento[], type: number }) {
    const { data, type } = result;
    if (type == 1) {
      this.sender = { ...data as DetalleMantenerAsiento };
      this.sender.allDisabledCliente = true
      this.sender.disabledTdocum = true
      this.sender.disabledSerie = true
      this.sender.disabledNumero = true
      this.sender.disabledFecha = true
      return
    }
    this.modalService.close(cleanRegistroItemMantenerAsiento(data as DetalleMantenerAsiento[], this.store_contabilidad.sender()));
  }

  close() {
    const valida = validaFormItemMantenerAsiento(this.mapToDataValidar(), this.store_contabilidad.enableCcosto(), this.store_contabilidad.enableSubccosto(), this.store_contabilidad.enableProyecto(),
      this.enableValidationRC(), this.enabledReferenciaContable, this.referencia.sender(), this.toast)
    if (!valida) return
    if (this.enabledReferenciaContable) this.sender = { ...this.sender, ...this.referencia.sender() }
    this.modalService.close(cleanRegistroItemMantenerAsiento([this.sender], this.store_contabilidad.sender()));
  }

  blurImporte = () => {
    if (!this.sender.importe) return
    const cleanImporte = cleanNumber(this.sender.importe)
    const operacion01 = cleanImporte * this.sender.tcambio01
    const operacion02 = cleanImporte * this.sender.tcambio02
    this.sender.impor01 = formatNumber(this.decimalPipe, operacion01)
    this.sender.impor02 = formatNumber(this.decimalPipe, operacion02)
  }

  blurFecha = async () => {
    if (!this.sender.fecha) return
    this.sender.tcambio = await this.tipoCambioAutomatico.obtenerTipoCambioNormal(this.sender.fecha, this.sender.moneda)
  }

  // onCuenta(cuenta: PlanCuentas) {
  //   const { moneda01 } = cuenta
  //   this.handleMoneda(moneda01)
  //   this.cuentaSignal.set(cuenta)
  // }

  handleMoneda(codmon?: string) {
    if (codmon) this.sender.moneda = codmon
    const tc = calcularTipoCambio(this.sender.moneda, this.sender.tcambio, { tc01: 'tcambio01', tc02: 'tcambio02' })
    this.sender = { ... this.sender, ...tc }
    this.blurImporte()
  }

  // disableCuenta(event: boolean) {
  //   if (!event) {
  //     this.cuentaSignal.set(null)
  //     this.sender.ccosto = ''
  //     this.sender.subcco = ''
  //     this.sender.proyec = ''
  //     this.sender.desccosto = ''
  //     this.sender.desproyec = ''
  //     this.sender.dessubcco = ''
  //     this.sender.disabledCCosto = false
  //     this.sender.disabledSubcco = false
  //     this.sender.disabledProyec = false
  //   }
  // }

  // disabledCcosto(event: boolean) {
  //   if (!event) {
  //     this.ccostoSignal.set(null)
  //     this.sender.subcco = ''
  //     this.sender.dessubcco = ''
  //     this.sender.disabledSubcco = false
  //   }
  // }

  // onCcosto(ccosto: CentroCostoResponse) {
  //   this.ccostoSignal.set(ccosto)
  // }

  // CONTABILIDAD

  onCuenta(cuenta: PlanCuentas) {
    const { moneda01 } = cuenta
    this.handleMoneda(moneda01)
    this.store_contabilidad.onCuenta(cuenta)
  }
  onCentroCosto(ccosto: CentroCostoResponse) {
    this.store_contabilidad.onCcosto(ccosto)
  }

  disabledCuenta(disabled: boolean) {
    this.store_contabilidad.disableCuenta(disabled)
  }

  disabledCcosto(disabled: boolean) {
    this.store_contabilidad.disabledCcosto(disabled)
  }

  // REFERENCIA CONTABLE

  onClienteRef = (cliente: Cliente) => {
    this.referencia.onClienteRef(cliente)
  }

  changeSedeClienteRef = () => {
    this.referencia.changeSede()
  }

  disabledClienteRef = (disabled: boolean) => {
    this.referencia.disabledClienteRef(disabled)
  }

}
