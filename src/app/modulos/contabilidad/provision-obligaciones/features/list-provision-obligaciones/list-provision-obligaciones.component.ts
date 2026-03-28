import { Component, computed, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LibroContableService } from '@contabilidad/configuracion/libros-contables/data-access/libro-contable.service';
import { LibroContable } from '@contabilidad/configuracion/libros-contables/models/libro-contable.model';
import { LibrosContables } from '@contabilidad/mantener-asiento/utils/constantes';
import { ModalsContabilidadService } from '@contabilidad/modals/data-access/modals-contabilidad.service';
import { ProvisionObligacionesActionsService } from '@contabilidad/provision-obligaciones/data-access/provision-obligaciones-actions.service';
import { ProvisionObligacionesManagerService } from '@contabilidad/provision-obligaciones/data-access/provision-obligaciones-manager.service';
import { ProvisionObligacionesService } from '@contabilidad/provision-obligaciones/data-access/provision-obligaciones.service';
import { opcionesProvisionObligaciones, ProvisionObligacionesFunciones } from '@contabilidad/provision-obligaciones/helper/crear-opciones-menu-list';
import { ProvisionObligacionesResponse } from '@contabilidad/provision-obligaciones/models/provision-obligaciones.response';
import { ID_PROVISION_OBLIGACIONES } from '@contabilidad/provision-obligaciones/utils/constantes';
import { datatableProvisionObligaciones } from '@contabilidad/provision-obligaciones/utils/datatable';
import { REG_ROUTE_PROVISION_OBLIGACIONES, REG_ROUTE_PROVISION_OBLIGACIONES_EDIT } from '@contabilidad/provision-obligaciones/utils/routes-contantes';
import { ImpresionesContabilidadService } from '@contabilidad/shared/data-access/impresiones-contabilidad.service';
import { PermissOperationsFacade } from '@contabilidad/shared/facade/permiss-operations.facade';
import { ConsultaContabilidad } from '@contabilidad/shared/models/consulta-contabilidad';
import { PermissOperationsStore } from '@contabilidad/shared/store/permiss-operations.store';
import { ConfigHeaderContabilidad, HeaderConsultaContabilidadComponent } from '@contabilidad/shared/ui/header-consulta-contabilidad/header-consulta-contabilidad.component';
import { setStorageContabilidad } from '@contabilidad/shared/utils/list-storage';
import { CuentaPagarResponse } from '@cuentas-pagar/planilla/planilla-shared/models/cuenta-pagar-response.model';
import { situaciones } from '@cuentas-pagar/planilla/planilla-shared/utils/constantes';
import { DocumentosAdjuntosActionService } from '@shared/data-access/documentos-adjuntos-action.service';
import { RecursosService } from '@shared/data-access/recursos.service';
import { SITUACIONES_PLANILLA } from '@shared/utils/general/constantes-cxc';
import { renderEstado, renderSituac } from '@shared/utils/general/render-table';
import { tsiResource } from '@shared/utils/general/utils-mover-update';
import { StorageService } from 'core-tsi';
import { TABLE_EVENTS, TableData, ToastService, ButtonComponent, HeaderComponent, DropdownMenuComponent, handleSuccessResult, handleEmptyResult, TableUltimateComponent, CellRendered, AlertConfirmationService, handleErrorsApi, AlertErrorService } from 'ng-components-tsi';
import { firstValueFrom } from 'rxjs';
import { formatDateToDDMMYYYY, MANTENIMIENTO, to, validaArray } from 'shared-tsi';

@Component({
  selector: 'app-list-provision-obligaciones',
  imports: [ButtonComponent, HeaderComponent, HeaderConsultaContabilidadComponent, DropdownMenuComponent, TableUltimateComponent],
  templateUrl: './list-provision-obligaciones.component.html',
  styles: ``,
  providers: [PermissOperationsFacade, PermissOperationsStore]
})
export default class ListProvisionObligacionesComponent {

  readonly facade_permiss = inject(PermissOperationsFacade)
  readonly store_permiss = inject(PermissOperationsStore)

  private readonly actions = inject(ProvisionObligacionesActionsService)
  private readonly impresiones = inject(ImpresionesContabilidadService)
  private readonly adjuntos = inject(DocumentosAdjuntosActionService)
  private service = inject(ProvisionObligacionesService)
  private readonly libroContableService = inject(LibroContableService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)
  private readonly router = inject(Router)

  title = `Registro de provisión de obligaciones`
  situaciones = situaciones
  indices = [0, 1]
  rxLibros = tsiResource<LibroContable[]>(() => this.libroContableService.findByClase(18))

  dataList = signal<ProvisionObligacionesResponse[]>([])
  haveData = computed(() => this.dataList().length > 0)
  withFiltro = signal(true)
  altoContainer = computed(() => this.withFiltro() ? 500 : 250)

  tableHeader: TableData[] = datatableProvisionObligaciones
  condicionesCeldas: CellRendered[] = [renderSituac, renderEstado]

  sender: ConsultaContabilidad = { periodo: this.recursos.getPeriodoActual() }
  config: ConfigHeaderContabilidad = { showFechas: false, showAsiento: false }

  constructor() {
    effect(() => {
      const ok = this.rxLibros.success()
      if (!ok) return
      this.assignLibDefault()
    })
  }

  assignLibDefault() {
    const libros: LibroContable[] = this.rxLibros.data()
    if (!validaArray(libros)) return null
    const exists = libros.some(l => l.codlib == LibrosContables.PROVISION_OBLIGACIONES)
    const lib = exists ? LibrosContables.PROVISION_OBLIGACIONES : libros[0].codlib
    this.store_permiss.setLibro(lib)
  }

  opcionesDropdown = (row: ProvisionObligacionesResponse) => {
    const funciones: ProvisionObligacionesFunciones = {
      anular: (r) => this.anular(r),
      modificar: (r) => this.goToEdit(r),
      aprobar: (r) => this.approbe(r),
      detalleAprobacion: (r) => this.actions.approveDetails(r.libro, r.periodo, r.mes, r.secuencia, r.observaprob, r.faprob, r.haprob),
      imprimir: (r) => this.actions.print(r.libro, r.periodo, r.mes, r.secuencia),
      adjuntos: (r) => this.adjuntos.openAdjuntosCxp(r as string as CuentaPagarResponse)
    }
    return opcionesProvisionObligaciones(row, funciones)
  }

  ngOnInit(): void {
    this.store_permiss.enableValidacion.set(true)
    const filtroData = StorageService.getFiltro()
    if (!filtroData || filtroData.id !== ID_PROVISION_OBLIGACIONES) return
    this.sender = filtroData.filtros
    this.store_permiss.setContext(filtroData.filtros)
    if (!filtroData.type) this.buscar()
  }

  eventHandlers = {
    [TABLE_EVENTS.DOUBLE_CLICK]: (r: ProvisionObligacionesResponse) => this.impresiones.printPlanillaProvisionObligacionesPDF(r.libro, r.periodo, r.mes, r.secuencia),
    [TABLE_EVENTS.RIGHT_CLICK]: (r: ProvisionObligacionesResponse) => this.goToEdit(r),
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers[usecase]
    handler?.(data)
  }

  goToNuevo() {
    this.setStorage(MANTENIMIENTO.REGISTRO)
    const { libro, periodo, mes } = this.sender
    this.router.navigate([`${REG_ROUTE_PROVISION_OBLIGACIONES}`], { queryParams: { context: `${libro}-${periodo}-${mes}` } })
  }

  goToEdit({ libro, periodo, mes, secuencia, situac }: ProvisionObligacionesResponse) {
    if (situac != SITUACIONES_PLANILLA.EMITIDA) {
      this.toast.error('Error', 'Solo se pueden modificar provisiones emitidas.')
      return
    }
    this.setStorage(MANTENIMIENTO.UPDATE)
    this.router.navigateByUrl(`${REG_ROUTE_PROVISION_OBLIGACIONES_EDIT(libro, periodo, mes, secuencia)}`)
  }

  private setStorage(usecase: MANTENIMIENTO) {
    this.sender = { ...this.facade_permiss.inverseContext(this.sender) }
    setStorageContabilidad(this.sender, usecase, ID_PROVISION_OBLIGACIONES)
  }

  buscar(reload: boolean = false) {
    this.sender = { ...this.facade_permiss.inverseContext(this.sender) }
    this.service.findAll(this.sender).subscribe({
      next: (res) => handleSuccessResult(this.dataList, this.withFiltro, res, reload, this.tableHeader, null),
      error: () => handleEmptyResult(this.dataList, this.withFiltro, this.toast)
    })
  }

  async approbe(row: ProvisionObligacionesResponse) {
    const { libro, periodo, mes, secuencia } = row
    const result = await this.actions.approbe(libro, periodo, mes, secuencia)
    if (!result) return
    this.buscar(true)
  }

  async anular(row: ProvisionObligacionesResponse) {
    const { libro, periodo, mes, secuencia, razonc, femisi } = row
    const result = await this.actions.anular(libro, periodo, mes, secuencia, razonc, femisi)
    if(!result) return
    this.toast.success('Exito', 'Se anuló correctamente la planilla')
    this.buscar(true)
  }


}
