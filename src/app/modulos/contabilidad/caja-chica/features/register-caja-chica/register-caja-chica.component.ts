import { DecimalPipe, NgClass } from '@angular/common';
import { Component, computed, effect, inject, input, linkedSignal } from '@angular/core';
import { ButtonComponent, InputComponent, DobleInputComponent, AlertErrorService, handleErrorsApi, TableAdvanceComponent, ToastService, DropdownMenuComponent, DropdownOption, TableUltimateComponent, AlertConfirmationService, handleSuccessApi } from "ng-components-tsi";
import { UiInfoRegComprasComponent } from "@contabilidad/registro-compras/ui/ui-info-reg-compras/ui-info-reg-compras.component";
import { UiReferenciaContableComponent } from "@contabilidad/shared/ui/ui-referencia-contable/ui-referencia-contable.component";
import { RecursosStore } from './store/recursos.store';
import { RegisterCajaChicaFacade } from './facade/register-caja-chica.facade';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { RegisterCajaChicaStore } from './store/register-caja-chica.store';
import { MANTENIMIENTO } from 'shared-tsi';
import { Router } from '@angular/router';
import { pathCompras } from '@contabilidad/registro-compras/utils/routes-constantes';
import { DetalleCajaChicaStore } from './store/detalle-caja-chica.store';
import { UiStepsComponent } from "@contabilidad/shared/ui/ui-steps/ui-steps.component";
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { pathAccountCajaChica, pathListCajaChica } from '@contabilidad/caja-chica/utils/routes-constantes';
import { DetalleCajaChica } from '@contabilidad/caja-chica/models/caja-chica-request';
import { CajaChicaDetalleFunciones, opcionesDetalleCajaChica } from '@contabilidad/caja-chica/helper/crear-opciones-menu-det-list';
import { CONTABILIDAD_ACTIONS } from '@contabilidad/shared/utils/action-type';
import { ListRegistroComprasFacade } from '@contabilidad/registro-compras/features/list-registro-compras/facade/list-registro-compras.facade';
import { ESTADOS_CAJA, SITUACIONES } from '@shared/utils/general/constantes-contabilidad';
import { ReferenciaContableStore } from '@contabilidad/shared/store/referencia-contable.store';
import { ReferenciaContableFacade } from '@contabilidad/shared/facade/referencia-contable.facade';
import { STATUS_MODAL } from '@shared/utils/constantes-modal';

@Component({
  selector: 'app-register-caja-chica',
  imports: [ButtonComponent, InputComponent, UiInfoRegComprasComponent, UiReferenciaContableComponent, DobleInputBuscarComponent, DobleInputComponent, DecimalPipe, DropdownMenuComponent, TableUltimateComponent, UiStepsComponent, NgClass],
  templateUrl: './register-caja-chica.component.html',
  styles: ``,
  animations: [fadeInOut],
  providers: [RecursosStore, RegisterCajaChicaFacade, RegisterCajaChicaStore, DetalleCajaChicaStore, ListRegistroComprasFacade, ReferenciaContableStore, ReferenciaContableFacade]
})
export default class RegisterCajaChicaComponent {

  readonly facade = inject(RegisterCajaChicaFacade)
  readonly det_facade = inject(ListRegistroComprasFacade)

  readonly ref_facade = inject(ReferenciaContableFacade)
  readonly ref_store = inject(ReferenciaContableStore)

  readonly resources = inject(RecursosStore)
  readonly store = inject(RegisterCajaChicaStore)
  readonly det_store = inject(DetalleCajaChicaStore)
  readonly alertError = inject(AlertErrorService)
  readonly toast = inject(ToastService)
  readonly alertConfirmation = inject(AlertConfirmationService)

  readonly numint = input<string>('')
  readonly readonly = input<boolean>(false)
  
  editMode = linkedSignal(() => this.numint() ? MANTENIMIENTO.UPDATE : MANTENIMIENTO.REGISTRO)
  editModeValue = computed(() => this.editMode() == MANTENIMIENTO.UPDATE)

  showOptions = computed(() => {
    if(this.readonly()) return false
    return this.editModeValue() && this.store.enableAprobar()
  })

  private router = inject(Router)
  wlabelH = 80;
  wlabel = 120
  padding = 'pb-1'

  opcionesDropdown = (row: DetalleCajaChica) => {
    const funciones: CajaChicaDetalleFunciones = {
      descontabilizar: (r) => this.anularDescontabilizarDetalle(r, CONTABILIDAD_ACTIONS.DESCONTABILIZAR),
      contabilizar: (r) => this.goToEditConta(r, MANTENIMIENTO.CONTABILIZAR),
      modificar: (r) => this.goToEditConta(r, MANTENIMIENTO.UPDATE),
      anular: (r) => this.anularDescontabilizarDetalle(r, CONTABILIDAD_ACTIONS.ANULAR),
      imprimirContabilizado: (r) => this.impresionesDetalle(r, 1),
      desvincular: (r) => this.desvincular(r),
      detalleDocumento: (r) => this.det_facade.openDetails(r.tipo, r.docume),
      adjuntos: (r) => this.det_facade.openAdjuntos(r.tipo, r.docume)
    }
    return opcionesDetalleCajaChica(row, this.store.data(),funciones, this.readonly())
  }

  constructor() {
    effect(() => {
      if (this.resources.recursosFinalize()) {
        if (this.numint()) {
          this.loadData(this.numint())
          return
        }
        this.facade.init()
      }
    })
  }

  async loadData(numint: string) {
    const result = await this.facade.loadData(numint)
    if (!result.ok) handleErrorsApi(result.error, this.alertError)
  }

  back() {
    this.router.navigate([`${pathListCajaChica}`])
  }

  addRegCompras() {
    const { libro, periodo, mes } = this.store.data()
    const { codclir, codenv} = this.ref_store.sender()
    this.router.navigate([pathCompras], { queryParams: { cajaID: this.getNumint(), context: `${libro}-${periodo}-${mes}`, codclir, codenv} })
  }

  async goToEditConta({ tipo, docume, situac }: DetalleCajaChica, usecase: MANTENIMIENTO) {
    const response = await this.det_facade.goToEditConta(tipo, docume, situac, usecase)
    if (!response.ok) {
      this.toast.error('Error', response.error)
      return
    }
    this.router.navigate([response.result], { queryParams: { cajaID: this.getNumint() } })
  }

  goToContabilizar() {
    this.router.navigate([`${pathAccountCajaChica(this.getNumint())}`])
  }

  blurFemisi = () => this.facade.blurFemisi()

  async save() {
    const validacion = this.facade.validacion()
    if (validacion) {
      this.toast.error('Error', validacion)
      return
    }

    const result = await this.facade.save(this.editMode())
    if (!result.ok) {
      handleErrorsApi(result.error, this.alertError)
      return
    }
    this.editMode.set(MANTENIMIENTO.UPDATE)
  }

  opcionesDropdownImportacion(): DropdownOption[] {
    return [
      { text: 'Descargar formato en blanco', icon: 'descargar', action: () => null },
      { text: 'Importar detalle', icon: 'subir', action: () => null, upload: true, accept: '.xlsx', fileAction: (file: File) => null },
    ]
  }

  getNumint() {
    const { tipo, docume } = this.store.data()
    return this.numint() || `${tipo}-${docume}` || null
  }

  async contabilizarMasivo() {
    const result = await this.facade.accountDetail()
    if (!result.ok) {
      handleErrorsApi(result.error, this.alertError)
      return
    }
    this.toast.success('Exito', 'Se contabilizaron todos correctamente')
  }

  private mapEstados = {
    [ESTADOS_CAJA.APROBADO]: { message:'<b>Aprobar</b>', valida: true, successMessage: 'aprobado' },
    [ESTADOS_CAJA.DESAPROBADO]: { message: '<b>Desaprobar</b>', valida:false, successMessage: 'desaprobado' },
    [ESTADOS_CAJA.EN_RENDICION]: { message: 'pasar a <b>En rendición</b>', valida:false, successMessage: 'pasado a En rendición' },
    [ESTADOS_CAJA.PAGADO]: { message: 'marcar como <b>Pagado</b>', valida:false, successMessage: 'marcado como Pagado' },
  }

  async aprobarCajaChica(estado: 'S' | 'N' | 'A' |'C') {
    const map = this.mapEstados[estado]
    if(!map) return // SI NO EXISTE EN EL MAP, NO HACEMOS NADA
    if (map.valida && !this.det_store.enabledContabilizar()) {
      this.toast.error('Error', 'Todos los documentos deben estar contabilizados para aprobar la caja chica.'); return
    }
    const html = `¿Estas seguro de ${map.message} la caja chica <br> <b>N°${this.getNumint()}</b>?`
    const confirm = await this.alertConfirmation.mostrarModalConfirmacion({ texto: html })
    if (!confirm) return
    const response = await this.facade.approve(estado, confirm)
    if (!response.ok) {
      handleErrorsApi(response.error, this.alertError)
      return
    }
    this.toast.success('Exito', `Se ha ${map.successMessage} la caja chica correctamente.`)
  }

  async anularDescontabilizarDetalle(row: DetalleCajaChica, usecase: CONTABILIDAD_ACTIONS) {
    const { tipo, docume } = row
    const numint = `${tipo}-${docume}`
    const html = `¿Estas seguro de ${CONTABILIDAD_ACTIONS[usecase]} el registro <br> <b>${numint}</b>?`
    const result = await this.alertConfirmation.mostrarModalConfirmacion({ texto: html, showTextarea: false })
    if (!result) return

    const response = await this.det_facade.anularDescontabilizar(tipo, docume, usecase)
    if (!response.ok) {
      handleErrorsApi(response.error, this.alertError)
      return
    }
    handleSuccessApi(this.toast, () => this.loadData(this.getNumint()))
  }

  impresionesDetalle(row: DetalleCajaChica, usecase: number) {
    const { libro, periodo, mes, asiento, tipo, docume, situac } = row
    if (usecase == 1 && situac != SITUACIONES.CONTABILIZADO) {
      this.toast.error('Error', 'Solo se puede imprimir los registros contabilizados')
      return
    }
    this.det_facade.impresionesApi(libro, periodo, mes, asiento, tipo, docume, usecase)
  }

  async vincular(){
    const response = await this.facade.openModalVincularRegistroCompras()
    if(response.status == STATUS_MODAL.ERROR) {
      handleErrorsApi(response.message, this.alertError)
      return
    }
    if(response.status == STATUS_MODAL.SUCCESS){
      this.toast.success('Exito', response.message)
    }
  }

  async desvincular(row: DetalleCajaChica) {
    const response = await this.facade.desvincularRegistroCompras(row)
    if (!response.ok) {
      handleErrorsApi(response.error, this.alertError)
      return
    }
    this.toast.success('Exito', 'Se ha desvinculado el registro de compras correctamente.')
  }
}
