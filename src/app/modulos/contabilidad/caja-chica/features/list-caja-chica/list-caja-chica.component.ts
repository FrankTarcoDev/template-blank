import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RecursosService } from '../../../../../shared/data-access/recursos.service';
import { FormateadorService, TableData, ToastService, TableAdvanceOptimizadaComponent, ButtonComponent, HeaderComponent, handleSuccessResult, handleEmptyResult, AlertErrorService, AlertConfirmationService, handleSuccessApi, handleErrorsApi, DropdownMenuComponent, TABLE_EVENTS } from 'ng-components-tsi';
import { LibroContableService } from '../../../configuracion/libros-contables/data-access/libro-contable.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { renderEstadoCajaChica, renderNegativo, renderSituacContabilidad } from '../../../../../shared/utils/general/render-table';
import { ConsultaContabilidad } from '../../../shared/models/consulta-contabilidad';
import { ConfigHeaderContabilidad, HeaderConsultaContabilidadComponent } from "../../../shared/ui/header-consulta-contabilidad/header-consulta-contabilidad.component";
import { AreasService } from '../../../../configuracion/areas/data-access/areas.service';
import { CajaChicaService } from '../../data-access/caja-chica.service';
import { datatableCajaChica } from '../../utils/datatable';
import { CajaChicaManagerService } from '../../data-access/caja-chica-manager.service';
import { ImpresionesContabilidadService } from '../../../shared/data-access/impresiones-contabilidad.service';
import { CajaChicaFunciones, opcionesCajaChica } from '../../helper/crear-opciones-menu-list';
import { CajaChicaContableResponse } from '../../models/caja-chica-contable-response';
import { CajaChicaAprobacionService } from '../../data-access/caja-chica-aprobacion.service';
import { Router } from '@angular/router';
import { StorageService } from 'core-tsi';
import { PERMITE_MODIFICAR_CONTABILIDAD } from '@shared/utils/general/constantes-contabilidad';
import { pathEditCajaChica, pathRegCajaChica } from '@contabilidad/caja-chica/utils/routes-constantes';
import { PermissOperationsStore } from '@contabilidad/shared/store/permiss-operations.store';
import { PermissOperationsFacade } from '@contabilidad/shared/facade/permiss-operations.facade';
import { MANTENIMIENTO } from 'shared-tsi';
import { setStorageContabilidad } from '@contabilidad/shared/utils/list-storage';
import { ID_CAJA_CHICA } from '@contabilidad/caja-chica/utils/constantes';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { ModalsContabilidadService } from '@contabilidad/modals/data-access/modals-contabilidad.service';
import { DocumentosAdjuntosActionService } from '@shared/data-access/documentos-adjuntos-action.service';
import { CajaChicaActionsService } from '@contabilidad/caja-chica/data-access/caja-chica-actions.service';

@Component({
  selector: 'app-list-caja-chica',
  imports: [TableAdvanceOptimizadaComponent, ButtonComponent, HeaderComponent, HeaderConsultaContabilidadComponent, DropdownMenuComponent],
  templateUrl: './list-caja-chica.component.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers:[PermissOperationsStore, PermissOperationsFacade],
  animations:[fadeInOut]
})
export default class ListCajaChicaComponent {

  private cajaChicaService = inject(CajaChicaService)
  private cajaChicaManagerService = inject(CajaChicaManagerService)
  private cajaChicaAprobacionService = inject(CajaChicaAprobacionService)
  private adjuntos = inject(DocumentosAdjuntosActionService)

  readonly facade_permiss = inject(PermissOperationsFacade)
  readonly store_permiss = inject(PermissOperationsStore)

  private readonly actions = inject(CajaChicaActionsService)
  private readonly modalsContabilidad = inject(ModalsContabilidadService)
  private readonly impresionesService = inject(ImpresionesContabilidadService)
  private readonly areasService = inject(AreasService)
  private readonly libroContableService = inject(LibroContableService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly alertConfirmacionService = inject(AlertConfirmationService)
  private readonly formateadorService = inject(FormateadorService)
  private readonly router = inject(Router)

  title = "Consulta de caja chica"

  rxLibros = rxResource({ loader: () => this.libroContableService.findOfCajaChicaContable() })
  rxAreas = rxResource({ loader: () => this.areasService.findAll() })
  lstLibros = computed(() => this.rxLibros.value() ?? [])
  lstAreas = computed(() => this.rxAreas.value() ?? [])

  dataList = signal<CajaChicaContableResponse[]>([])
  haveData = computed(() => this.dataList().length > 0)
  selectedRow = signal<string>(null)
  withFiltro = signal(true)
  altoContainer = computed(() => this.withFiltro() ? 500 : 250)

  tableHeader: TableData[] = datatableCajaChica
  condicionesCeldas = [renderSituacContabilidad, renderEstadoCajaChica(), renderNegativo(['saldo'])]

  sender: ConsultaContabilidad = {
    periodo: this.recursos.getPeriodoActual(),
    mes: this.recursos.getMesActual(),
    area: -1
  }

  config: ConfigHeaderContabilidad = { showFechas: false, showSire: false, showProveedor: false, showAsiento: false, showArea: true }

  private setStorage(usecase:MANTENIMIENTO) {
    this.sender = {...this.facade_permiss.inverseContext(this.sender)}
    setStorageContabilidad(this.sender, usecase, ID_CAJA_CHICA)
  }

  ngOnInit(): void {
    this.store_permiss.setValidation(true)
    const filtroData = StorageService.getFiltro()
    if (!filtroData || filtroData.id !== ID_CAJA_CHICA) return
    this.sender = filtroData.filtros
    this.store_permiss.setContext(filtroData.filtros)
    this.selectedRow.set(filtroData.selected)
    if (!filtroData.type) this.buscar()
  }

  private readonly eventHandlers = {
    [TABLE_EVENTS.DOUBLE_CLICK]: (data: CajaChicaContableResponse) => this.impresionesAsiento(data, 2),
    [TABLE_EVENTS.RIGHT_CLICK]: (data: CajaChicaContableResponse) => this.goToEdit(data),
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers[usecase]
    handler?.(data)
  }

  goToNuevo() {
    this.setStorage(MANTENIMIENTO.REGISTRO)
    this.router.navigateByUrl(`${pathRegCajaChica}`)
  }

  goToEdit({ tipo, docume, situac }: CajaChicaContableResponse) {
    if (!PERMITE_MODIFICAR_CONTABILIDAD.includes(situac)) {
      this.toast.error('Error', `Solo se pueden modificar registros en proceso.`)
      return
    }
    this.setStorage(MANTENIMIENTO.UPDATE)
    const numint = `${tipo}-${docume}`
    this.router.navigateByUrl(`${pathEditCajaChica(numint)}`)
  }

  opcionesDropdown = (row: CajaChicaContableResponse) => {
    const funciones: CajaChicaFunciones = {
      descontabilizar: (r) => this.anularDescontabilizar(r, 1),
      anular: (r) => this.anularDescontabilizar(r, 2),
      modificar: (r) => this.goToEdit(r),
      aprobar: (r) => this.cajaChicaAprobacionService.aprobarCajaChica(r.tipo, r.docume, () => this.buscar(true)),
      imprimirContabilizado: (r) => this.impresionesAsiento(r, 1),
      imprimirCaja: (r) => this.impresionesAsiento(r, 2),
      historial: (r) => this.cajaChicaAprobacionService.openHistorialAprobacionModal(r.tipo, r.docume),
      detalleDocumento: (r) => this.modalsContabilidad.openDetailCajaChica(`${r.tipo}-${r.docume}`),
      flujoCaja: (r) => this.modalsContabilidad.openModalHelpFlujoCaja(r.libro, r.periodo, r.mes, r.asiento),
      adjuntos: (r) => this.adjuntos.openAdjuntosCompr010(r.tipo, r.docume)
    }
    return opcionesCajaChica(row, funciones)
  }

  buscar(reload?: boolean) {
    this.sender = {...this.facade_permiss.inverseContext(this.sender)}
    this.cajaChicaService.findAll(this.sender).subscribe({
      next: (res) => handleSuccessResult(this.dataList, this.withFiltro, res, reload, this.tableHeader, this.formateadorService),
      error: () => handleEmptyResult(this.dataList, this.withFiltro, this.toast)
    })
  }

  async anularDescontabilizar(row: CajaChicaContableResponse, usecase: number) {
    const { tipo, docume } = row
    const result = await this.actions.anularDescontabilizar(tipo, docume, usecase)
    if(!result) return
    this.toast.success('Exito', 'Se realizó la acción correctamente')
    this.buscar(true)
  }

  impresionesAsiento(row: CajaChicaContableResponse, usecase: number) {
    this.actions.impresionesAsiento(row.libro, row.periodo, row.mes, row.asiento, row.tipo, row.docume, usecase)
  }
}
