import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ButtonComponent, HeaderComponent, TableData, ToastService, handleSuccessResult, handleEmptyResult, DropdownMenuComponent, PaginadorComponent, InputComponent, AlertErrorService, AlertConfirmationService, handleSuccessApi, handleErrorsApi, handleResetNoSignal, TABLE_EVENTS, DropdownOption, TableUltimateComponent } from "ng-components-tsi";
import { ConfigHeaderContabilidad, HeaderConsultaContabilidadComponent } from "@contabilidad-shared/ui/header-consulta-contabilidad/header-consulta-contabilidad.component";
import { ConsultaContabilidad } from '@contabilidad-shared/models/consulta-contabilidad';
import { LibroContableService } from '@contabilidad-configuracion/libros-contables/data-access/libro-contable.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { RecursosService } from '@shared/data-access/recursos.service';
import { dropdownAnimationV2, fadeInOut } from '@directive/animaciones/fade-animation';
import { renderSire, renderSituacContabilidad } from '@shared/utils/general/render-table';
import { LibroContable } from '@contabilidad-configuracion/libros-contables/models/libro-contable.model';
import { cleanNumber, errorImpresion, MANTENIMIENTO, to, validaArray } from 'shared-tsi';
import { RegistroComprasService } from '@registro-compras/data-access/registro-compras.service';
import { datatableRegistroCompras } from '@registro-compras/utils/datatable';
import { opcionesRegistroCompras, RegistroComprasFunciones } from '@registro-compras/helper/crear-opciones-menu-list';
import { RegistroComprasResponse } from '@registro-compras/models/registro-compras-response';
import { StorageService } from 'core-tsi';
import { Router } from '@angular/router';
import { SITUACIONES } from '@shared/utils/general/constantes-contabilidad';
import { pathCompras } from '@contabilidad/registro-compras/utils/routes-constantes';
import { CONTABILIDAD_ACTIONS } from '@contabilidad/shared/utils/action-type';
import { ListRegistroComprasFacade } from './facade/list-registro-compras.facade';
import { ImportacionesContabilidadService } from '@contabilidad/shared/data-access/importaciones-contabilidad.service';
import { PermissOperationsFacade } from '@contabilidad/shared/facade/permiss-operations.facade';
import { PermissOperationsStore } from '@contabilidad/shared/store/permiss-operations.store';
import { setStorageContabilidad } from '@contabilidad/shared/utils/list-storage';
import { ID_REGISTRO_COMPRAS, LibrosContables } from '@contabilidad/mantener-asiento/utils/constantes';
import { INCLUYE_DETRACCION, REGIMENLIST } from '@contabilidad/registro-compras/utils/constantes';
import { DetraccionStore } from '../register-registro-compras/store/detraccion.store';
import { mapToDetraccionStore } from '@contabilidad/registro-compras/helper/mapToDetraccionStore';

@Component({
  selector: 'app-list-registro-compras',
  imports: [ButtonComponent, HeaderComponent, HeaderConsultaContabilidadComponent, DropdownMenuComponent, PaginadorComponent, InputComponent, TableUltimateComponent],
  templateUrl: './list-registro-compras.component.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [dropdownAnimationV2, fadeInOut],
  providers: [ListRegistroComprasFacade, PermissOperationsFacade, PermissOperationsStore, DetraccionStore]
})
export default class ListRegistroComprasComponent {

  readonly facade = inject(ListRegistroComprasFacade)
  readonly store_detrac = inject(DetraccionStore)
  readonly facade_permiss = inject(PermissOperationsFacade)
  readonly store_permiss = inject(PermissOperationsStore)

  private registroComprasService = inject(RegistroComprasService)

  private readonly libroContableService = inject(LibroContableService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly alertConfirmacionService = inject(AlertConfirmationService)
  private readonly importaciones = inject(ImportacionesContabilidadService)
  private readonly router = inject(Router)

  title = "Consulta de registro de compras"
  rxLibros = rxResource({ loader: () => this.libroContableService.findAll() })

  lstLibros = computed(() => this.filterLib(this.rxLibros.value()))
  page = signal(1)
  dataList = signal<any[]>([])
  dataLen = computed(() => this.dataList().length)
  haveData = computed(() => this.dataList().length > 0)
  withFiltro = signal(true)

  altoContainer = computed(() => this.withFiltro() ? 540 : 320)
  tableHeader: TableData[] = datatableRegistroCompras
  condicionesCeldas = [renderSituacContabilidad, renderSire]

  lstRegimen = REGIMENLIST

  sender: ConsultaContabilidad = {
    periodo: this.recursos.getPeriodoActual(),
    mes: this.recursos.getMesActual(),
    swsire: '',
    swcaja: false
  }

  disabledMes = signal<boolean>(false)

  showNuevoDoc = computed(() => {
    if(this.disabledMes()) return false
    return this.facade_permiss.enabledOperations()
  })

  config: ConfigHeaderContabilidad = { showFechas: false, showSire: true, showProveedor: true, showAsiento: true, showMesTodos: true }
  selectedRow = signal<RegistroComprasResponse | null>(null)
  haveSelected = computed(() => !!this.selectedRow())
  needDetraccion = computed(() => INCLUYE_DETRACCION.includes(this.selectedRow()?.swafeccion))

  isHonorarios = computed(() => this.store_permiss?.libro() == LibrosContables.HONORARIOS_PROFESIONALES )
  isCompras = computed(() => this.store_permiss?.libro() == LibrosContables.REGISTRO_COMPRAS)

  opcionesDropdown = (row: RegistroComprasResponse) => {
    const funciones: RegistroComprasFunciones = {
      descontabilizar: (r) => this.anularDescontabilizar(r, CONTABILIDAD_ACTIONS.DESCONTABILIZAR),
      contabilizar: (r) => this.goToEditConta(r, MANTENIMIENTO.CONTABILIZAR),
      modificar: (r) => this.goToEditConta(r, MANTENIMIENTO.UPDATE),
      anular: (r) => this.anularDescontabilizar(r, CONTABILIDAD_ACTIONS.ANULAR),
      imprimirContabilizado: (r) => this.impresiones(r, 1),
      imprimirCajaRendicion: (r) => this.impresiones(r, 2),
      detalleDocumento: (r) => this.facade.openDetails(r.tipo, r.docume),
      auditoria: (r) => null,
      adjuntos: (r) => this.facade.openAdjuntos(r.tipo, r.docume)
    }
    return opcionesRegistroCompras(row, funciones)
  }

  opcionesDropdownImportacion(): DropdownOption[] {
    return [
      { text: 'Cargar pendientes', icon: 'lista', action: () => this.openSireRegistroCompras() },
      { text: this.isHonorarios() ? 'Importar TXT Honorarios' : 'Importar TXT Sire', icon: 'subir', action: () => null, upload: true, accept: '.txt', fileAction: (file: File) => this.confirmFile(file) },
    ]
  }

  opcionesDropdownImportacionValida(): DropdownOption[] {
    return [
      { text: 'Cargar validaciones', icon: 'lista', action: () => this.openSireRegistroCompras(true) },
      { text: 'Validar TXT Sire', icon: 'subir', upload: true, accept: '.txt', fileAction: (file: File) => this.confirmFile(file, true) },
    ]
  }

  ngOnInit(): void {
    this.store_permiss.setValidation(true)
    const filtroData = StorageService.getFiltro()
    if (!filtroData || filtroData.id !== ID_REGISTRO_COMPRAS) return
    this.sender = filtroData.filtros
    this.facade_permiss.setContext(this.sender)
    if (!filtroData.type) this.buscar()
  }

  private readonly eventHandlers = {
    [TABLE_EVENTS.DOUBLE_CLICK]: (data: RegistroComprasResponse) => this.impresiones(data, 1),
    [TABLE_EVENTS.RIGHT_CLICK]: (data: RegistroComprasResponse) => this.goToEditConta(data, MANTENIMIENTO.UPDATE),
    [TABLE_EVENTS.CLICK]: (data: RegistroComprasResponse) => this.selectedRow.set({ ...data })
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers[usecase]
    handler?.(data)
  }

  rowClass(row: RegistroComprasResponse) {
    return {
      'text-error': row.situac == SITUACIONES.ANULADO, // anulado
      'text-success': !!row.doccaja && row.doccaja == 605, // RENDICION
      'text-blue': !!row.doccaja && row.doccaja != 605 // CAJA CHICA
    }
  }

  goToNuevo() {
    this.handleHistorial(MANTENIMIENTO.REGISTRO)
    const { libro, periodo, mes } = this.sender
    this.router.navigate([`${pathCompras}`], { queryParams: { context: `${libro}-${periodo}-${mes}` } })
  }

  openDetails({ tipo, docume }: RegistroComprasResponse) {
    this.facade.openDetails(tipo, docume)
  }

  async goToEditConta({ tipo, docume, situac, doccaja }: RegistroComprasResponse, usecase: MANTENIMIENTO) {
    if(!!doccaja) {
      this.toast.error('Error', 'No se puede realizar esta operación por tener una caja asociada')
      return
    }
    const response = await this.facade.goToEditConta(tipo, docume, situac, usecase)
    if (!response.ok) {
      this.toast.error('Error', response.error)
      return
    }
    this.handleHistorial(MANTENIMIENTO.UPDATE)
    this.router.navigateByUrl(response.result)
  }

  private handleHistorial(usecase: MANTENIMIENTO) {
    this.sender = { ...this.facade_permiss.inverseContext(this.sender) }
    setStorageContabilidad(this.sender, usecase, ID_REGISTRO_COMPRAS)
  }

  filterLib(list: LibroContable[]) {
    if (!validaArray(list)) return []
    return list.filter(item => item.destino == 3)
  }

  buscar(reset?: boolean, reload?: boolean) {
    this.sender = { ...this.facade_permiss.inverseContext(this.sender) }
    handleResetNoSignal(reset, this.page, this.sender)
    const send:ConsultaContabilidad = { ...this.sender, mes: this.disabledMes() ? null : this.sender.mes }
    this.registroComprasService.findAll(send).subscribe({
      next: (res) => handleSuccessResult(this.dataList, this.withFiltro, res, reload),
      error: () => handleEmptyResult(this.dataList, this.withFiltro, this.toast)
    })
  }

  loadData = async ({ offset, limit }: { offset: number; limit: number }): Promise<boolean> => {
    this.sender = ({ ...this.sender, offset, limit })
    this.buscar(false, true)
    return true
  }

  async anularDescontabilizar(row: RegistroComprasResponse, usecase: CONTABILIDAD_ACTIONS) {
    const { tipo, docume, numint } = row
    const html = `¿Estas seguro de ${CONTABILIDAD_ACTIONS[usecase]} el registro <br> <b>${numint}</b>?`
    const result = await this.alertConfirmacionService.mostrarModalConfirmacion({ texto: html, showTextarea: false })
    if (!result) return

    const response = await this.facade.anularDescontabilizar(tipo, docume, usecase)
    if (!response.ok) {
      handleErrorsApi(response.error, this.alertErrorService)
      return
    }
    handleSuccessApi(this.toast, () => this.buscar(true))
  }

  impresiones(row: RegistroComprasResponse, usecase: number) {
    const { libro, periodo, mes, asiento, tipo, docume, situac } = row
    if (usecase == 1 && situac != SITUACIONES.CONTABILIZADO) {
      this.toast.error('Error', 'Solo se puede imprimir los registros contabilizados')
      return
    }
    this.facade.impresionesApi(libro, periodo, mes, asiento, tipo, docume, usecase)
  }

  async openSireRegistroCompras(isValida:boolean = false) {
    const { libro, periodo, mes } = this.store_permiss
    const context = `${libro()}-${periodo()}-${mes()}`
    if(isValida) {
      this.facade.openValidaSire(context)
      return;
    }

    this.facade.openSire(context)
  }

  async confirmFile(file: File, isValida: boolean = false) {
    const confirm = await this.alertConfirmacionService.mostrarModalConfirmacion({ texto: `¿Está seguro de importar el archivo ${file.name}?`, showTextarea: false })
    if (!confirm) return

    const extractApi = () => {
      if (isValida) return this.importaciones.importTxtValidaSire(file);
      if (this.isHonorarios()) return this.importaciones.importTxtHonorarios(file);
      return this.importaciones.importTxtSire(file);
    };

    const response = await extractApi()

    if (!response.ok) errorImpresion(response.error, result => this.alertErrorService.mostrarModalError(result))
  }

  async openDetraccion() {
    if( !this.selectedRow() ) return
    const response = await this.facade.getData(this.selectedRow().tipo, this.selectedRow().docume)
    if(!response.ok) {
      this.toast.error('Error', 'No se pudo obtener la información del registro de compras')
      return
    }
    const data = response.result
    const importe = cleanNumber(data.importe)
    const moneda = data.moneda ?? 'PEN'
    const tipcam = Number(data.tipcam) ?? 1
    this.store_detrac.setData(mapToDetraccionStore(data))
    this.store_detrac.setDataDocumento(importe, moneda, tipcam, data.tdocum)
    const responseDetraccion = await this.facade.openDetraccion(data.tipo, data.docume,this.store_detrac._data())
    if(!responseDetraccion.ok) {
      if(responseDetraccion.error) handleErrorsApi(responseDetraccion.error, this.alertErrorService)
      return
    }
    this.toast.success('Éxito', 'Detracción actualizada correctamente')
    this.buscar(false, true)
  }

  async openDUA() {
    if( !this.selectedRow() ) return
    const find = this.dataList().find(item => this.isEqualsCompras(item, this.selectedRow()))
    const modal = await this.facade.openDUA(find)
    if(!modal.ok) {
      if(modal.error) handleErrorsApi(modal.error, this.alertErrorService)
      return
    }
    this.toast.success('Éxito', 'DUA asignado correctamente')
    this.buscar(false, true)
  }

  private isEqualsCompras(a:RegistroComprasResponse, b:RegistroComprasResponse) {
    return a.tipo == b.tipo && a.docume == b.docume
  }
}
