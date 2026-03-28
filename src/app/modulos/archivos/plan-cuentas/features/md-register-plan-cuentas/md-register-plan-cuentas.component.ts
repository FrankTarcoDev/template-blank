import { Component, computed, effect, HostListener, inject, linkedSignal, signal } from '@angular/core';
import { InputComponent, MdGenericoComponent, ToastService, ButtonComponent, NavTabsComponent, TabItemComponent, CheckBoxComponent, handleErrorsApi, AlertErrorService, AlertConfirmationService, DobleInputComponent, handleSuccessApi, handleResource, InputRadioComponent } from 'ng-components-tsi';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { dhList, ItemGenerico, MANTENIMIENTO } from 'shared-tsi';
import { rxResource } from '@angular/core/rxjs-interop';
import { EMPTY, Observable } from 'rxjs';
import { NgTemplateOutlet } from '@angular/common';
import { FORM_INFO_MANTENIMIENTO_PLAN_CUENTAS_INPUTS } from '@plan-cuentas/utils/configuracion';
import { BALANCE_PLAN_CUENTAS, campos_check_plan_cuentas, DETALLE_PLAN_CUENTAS, DOCUMENTOS_ORIGEN_PLAN_CUENTAS, NIVELES_PLAN_CUENTAS } from '@plan-cuentas/utils/constantes';
import { PlanCuentas } from '@plan-cuentas/models/plan-cuentas-model';
import { PlanCuentasRecursosService } from '@plan-cuentas/data-access/plan-cuentas-recursos.service';
import { validarPlanCuentas } from '@plan-cuentas/utils/validacion-form';
import { PlanCuentasService } from '@plan-cuentas/data-access/plan-cuentas.service';
import { mapTabPlanCuentas } from '@plan-cuentas/utils/tabs';
import { TabPlanCuentasTableComponent } from "@plan-cuentas/ui/tab-plan-cuentas-table/tab-plan-cuentas-table.component";
import { assignDefectPlanCuenta } from '@archivos/plan-cuentas/helper/asignar-defecto';
import { manageWidth } from '@archivos/shared/helpers/manejar-width';
import { TEXTOS } from '@shared/utils/general/textos';

@Component({
  selector: 'app-md-register-plan-cuentas',
  imports: [MdGenericoComponent, DobleInputBuscarComponent, InputComponent, InputRadioComponent, ButtonComponent, NavTabsComponent,
    TabItemComponent, NgTemplateOutlet, CheckBoxComponent, DobleInputComponent, TabPlanCuentasTableComponent],
  templateUrl: './md-register-plan-cuentas.component.html'
})

export class MdRegisterPlanCuentasComponent {

  private planCuentasService = inject(PlanCuentasService)
  private planCuentasRecursosService = inject(PlanCuentasRecursosService)

  private readonly activeModal = inject(NgbActiveModal)
  private readonly sesion = inject(SesionService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly toast = inject(ToastService)

  isRegister = signal<boolean>(false)
  isUpdate = signal<boolean>(false)

  titleComputed = computed(() => this.isUpdate() ? `Modificar plan de cuenta "${this.sender().cuenta ?? ''}-${this.sender().nombre ?? ''}"` : 'Nuevo plan de cuenta')

  textAlerta = 'La cuenta solo permite caracteres alfanuméricos, guion (-), punto (.) y slash (/).'
  textAlertaUpdate = 'Usa el botón Guardar para registrar o editar la información.'

  padding = 'pb-2'

  wLabel1 = 180
  wLabel2 = signal<number>(window.innerWidth >= 767 ? 130 : this.wLabel1)

  widthResponsive = signal<boolean>(window.innerWidth >= 992)

  dhList = dhList
  nivelesList = NIVELES_PLAN_CUENTAS
  monedasList = this.sesion.getMonedas()
  docOrigenList = DOCUMENTOS_ORIGEN_PLAN_CUENTAS
  balanceList = BALANCE_PLAN_CUENTAS

  cuentaSignal = signal<string>('')

  rxCuenta = rxResource({ request: this.cuentaSignal, loader: () => this.returnObservable(this.cuentaSignal()) })

  rxColumnasVentas = handleResource(() => this.planCuentasRecursosService.findAllColumnasVentas())
  lstColumnasVentas = computed(() => this.rxColumnasVentas.value() ?? [])

  rxColumnasCompras = handleResource(() => this.planCuentasRecursosService.findAllColumnaCompras())
  lstColumnasCompras = computed(() => this.rxColumnasCompras.value() ?? [])

  rxAnalitica = handleResource(() => this.planCuentasRecursosService.findAllTipoAnalitica())
  lstAnalitica = computed(() => this.rxAnalitica.value() ?? [])

  rxTipoGastos = handleResource(() => this.planCuentasRecursosService.findAllTipoGasto())
  lstTipoGastos = computed(() => this.rxTipoGastos.value() ?? [])

  sender = signal<PlanCuentas>({} as PlanCuentas)
  disabledCuenta: boolean = false
  allDisabled: boolean = false
  disabledConsulta: boolean = true

  dataTab = linkedSignal(() => this.handleTab(this.isUpdate(), this.isRegister()))
  activeTab = signal<number>(1)

  key = DETALLE_PLAN_CUENTAS

  inputs = FORM_INFO_MANTENIMIENTO_PLAN_CUENTAS_INPUTS

  tipoValidacion = signal<'DESTINO' | 'CCOSTO' | null>(null)

  validationList: ItemGenerico[] = [
    { codigo: 'DESTINO', descri: this.inputs.DESTINO_AUTOMATICO.title },
    { codigo: 'CCOSTO', descri: this.inputs.CHECK_CENTRO_COSTO.title },
    { codigo: 'NINGUNO', descri: this.inputs.CHECK_NINGUNO.title }
  ]

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    manageWidth(event, this.wLabel1, this.widthResponsive, this.wLabel2)
  }

  handleTab(update: boolean, registro: boolean) {
    if (update) return mapTabPlanCuentas[MANTENIMIENTO.UPDATE]
    if (registro) return mapTabPlanCuentas[MANTENIMIENTO.REGISTRO]
    return mapTabPlanCuentas[MANTENIMIENTO.CONSULTA]
  }

  constructor() {
    effect(() => {
      const cuenta = this.rxCuenta.value()
      if (cuenta) {
        this.sender.set({ ...cuenta, disabledDebe: !!cuenta.destid, disabledHaber: !!cuenta.destih })
        this.handleBackendProperties()
      }
    })
  }

  ngOnInit() {
    if (this.isRegister()) {
      assignDefectPlanCuenta(this.sender(), this.sesion.getCodUser())
    }
  }

  returnObservable(param: string): Observable<any> {
    if (this.isRegister()) return EMPTY
    if (!param) return EMPTY
    return this.planCuentasService.findById(param)
  }

  manageDisabled() {
    if (this.allDisabled) return true
    if (this.disabledConsulta) return true
    return false
  }

  save(close?: boolean) {
    const validate = validarPlanCuentas(this.sender(), this.inputs, this.toast)
    if (!validate) return
    this.handleBoolProperties()
    const service$ = this.isUpdate() ? this.planCuentasService.update(this.sender()) : this.planCuentasService.save(this.sender())
    service$.subscribe({
      next: () => this.handleSuccess(this.sender().cuenta, close),
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  handleSuccess(cuenta: string, close: boolean) {
    if (this.isUpdate()) {
      this.toast.success('Éxito', `Se modificó correctamente la cuenta ${cuenta}.`)
      close ? this.activeModal.close(true) : this.rxCuenta.reload()
      return
    }
    this.toast.success('Éxito', 'Se registró correctamente.')
    this.cuentaSignal.set(cuenta)
    this.isUpdate.set(true)
  }

  async delete() {
    const { cuenta } = this.sender()
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de eliminar la cuenta
              <b>${cuenta}</b>?`,
      showTextarea: false
    })
    if (motivo) {
      this.planCuentasService.delete(cuenta).subscribe({
        next: () => { handleSuccessApi(this.toast, () => this.onCancelar(true), `Se eliminó correctamente la cuenta ${cuenta}.`) },
        error: (err) => { handleErrorsApi(err, this.alertErrorService) }
      })
    }
  }

  onCancelar = async (refresh?: boolean) => {
    if (this.isUpdate()) {
      const confirm = await this.confirmClose()
      if (!confirm) return
    }
    this.activeModal.close(refresh)
  }

  async confirmClose() {
    const html = TEXTOS.closeAlert
    return this.alertConfirmationService.mostrarModalConfirmacion({ texto: html, showTextarea: false, focus: false })
  }

  handleBoolProperties() {
    this.sender.update(data => {
      campos_check_plan_cuentas.forEach(campo => {
        const boolKey = campo + 'Bool' as keyof PlanCuentas
        data[campo] = this.handleSN(data[boolKey] as boolean)
      })
      return data
    })
  }

  handleBackendProperties() {
    this.sender.update(data => {
      campos_check_plan_cuentas.forEach(campo => {
        data[campo + 'Bool'] = this.handleBoolean(data[campo])
      })

      if (data.destinoBool) {
        this.tipoValidacion.set('DESTINO')
      } else if (data.ccostoBool) {
        this.tipoValidacion.set('CCOSTO')
      } else {
        this.tipoValidacion.set(null)
      }
      return data
    })
  }

  handleBoolean(value: string): boolean {
    return value == 'S'
  }

  handleSN(propertie: boolean) {
    return propertie ? 'S' : 'N'
  }

  changeDestino() {
    this.sender.update(data => ({
      ...data, destidnom: '', destid: '', destih: '',
      destihnom: '', disabledDebe: false, disabledHaber: false
    }))
  }

  changeCentroCosto() { this.changeDestino() }

  onChangeValidacion(value: 'DESTINO' | 'CCOSTO' | 'NINGUNO') {
    const isNinguno = value == 'NINGUNO'
    this.sender.update(data => ({ ...data, destinoBool: isNinguno ? false : value == 'DESTINO', ccostoBool: isNinguno ? false : value == 'CCOSTO' }))
    if (value == 'DESTINO') this.changeDestino()
    if (value == 'CCOSTO' || isNinguno) this.changeCentroCosto()
  }
}