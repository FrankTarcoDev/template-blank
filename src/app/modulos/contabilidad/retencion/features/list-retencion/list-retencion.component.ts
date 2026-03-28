import { Component, computed, inject, signal } from '@angular/core';
import { AlertErrorService, ButtonComponent, DropdownMenuComponent, DropdownOption, handleEmptyResult, handleResource, HeaderComponent, TABLE_EVENTS, TableData, ToastService, TableUltimateComponent, AlertConfirmationService, handleErrorsApi, handleSuccessApi, configModal } from "ng-components-tsi";
import { ConfigHeaderContabilidad, HeaderConsultaContabilidadComponent } from "@contabilidad/shared/ui/header-consulta-contabilidad/header-consulta-contabilidad.component";
import { PermissOperationsFacade } from '@contabilidad/shared/facade/permiss-operations.facade';
import { PermissOperationsStore } from '@contabilidad/shared/store/permiss-operations.store';
import { ConsultaContabilidad } from '@contabilidad/shared/models/consulta-contabilidad';
import { RecursosService } from '@shared/data-access/recursos.service';
import { renderFacturacionElectronica, renderSituacContabilidad } from '@shared/utils/general/render-table';
import { CONTABILIDAD_ACTIONS } from '@contabilidad/shared/utils/action-type';
import { MANTENIMIENTO, to } from 'shared-tsi';
import { SesionService, StorageService } from 'core-tsi';
import { LibrosContables } from '@contabilidad/mantener-asiento/utils/constantes';
import { setStorageContabilidad } from '@contabilidad/shared/utils/list-storage';
import { Router } from '@angular/router';
import { LibroContableService } from '@contabilidad/configuracion/libros-contables/data-access/libro-contable.service';
import { LibroResolver } from '@contabilidad/shared/utils/libro-resolver';
import { RetencionService } from '@contabilidad/retencion/data-access/retencion.service';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { RetencionResponse } from '@contabilidad/retencion/models/retencion-response';
import { datatableRetenciones } from '@contabilidad/retencion/utils/datatable';
import { opcionesRetenciones, RetencionFunciones } from '@contabilidad/retencion/helper/crear-opciones-menu-list';
import { ImpresionesContabilidadService } from '@contabilidad/shared/data-access/impresiones-contabilidad.service';
import { SunatActionsService } from '@shared/data-access/sunat/sunat-actions.service';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { DescargasSunatService } from '@shared/data-access/sunat/descargas-sunat.service';
import { DescargasContabilidadService } from '@contabilidad/shared/data-access/descargas-contabilidad.service';
import { RetencionManagerService } from '@contabilidad/retencion/data-access/retencion-manager.service';
import { firstValueFrom } from 'rxjs';
import { SITUACIONES } from '@shared/utils/general/constantes-contabilidad';
import { pathRegistroRetencion } from '@contabilidad/retencion/utils/routes-constantes';
import { ID_RETENCION } from '@contabilidad/retencion/utils/constantes';
import { ModalsContabilidadService } from '@contabilidad/modals/data-access/modals-contabilidad.service';

@Component({
  selector: 'app-list-retencion',
  imports: [ButtonComponent, DropdownMenuComponent, HeaderComponent, HeaderConsultaContabilidadComponent, TableUltimateComponent],
  templateUrl: './list-retencion.component.html',
  styles: ``,
  providers: [PermissOperationsFacade, PermissOperationsStore],
  animations: [fadeInOut]
})
export default class ListRetencionComponent {
  
  readonly facade_permiss = inject(PermissOperationsFacade)
  readonly store_permiss = inject(PermissOperationsStore)

  private service = inject(RetencionService)
  private manager = inject(RetencionManagerService)

  private readonly libroContableService = inject(LibroContableService)
  private readonly recursos = inject(RecursosService)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)
  private readonly alertConfirmation = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly router = inject(Router)
  private readonly impresionesContabilidad = inject(ImpresionesContabilidadService)
  private readonly descargasContabilidad = inject(DescargasContabilidadService)
  private readonly sunatActions = inject(SunatActionsService)
  private readonly descargasSunat = inject(DescargasSunatService)
  private readonly modalsContabilidad = inject(ModalsContabilidadService)

  title = "Consulta de retenciones"

  rxLibros = handleResource(() => this.libroContableService.findAll())
  lstLibros = computed(() => LibroResolver(LibrosContables.REGISTRO_RETENCIONES, this.rxLibros.value()))

  dataList = signal<RetencionResponse[]>([])
  haveData = computed(() => this.dataList().length > 0)
  withFiltro = signal(true)
  altoContainer = computed(() => this.withFiltro() ? 400 : 250)

  tableHeader: TableData[] = datatableRetenciones
  condicionesCeldas = [renderSituacContabilidad, renderFacturacionElectronica]

  sender: ConsultaContabilidad = {periodo: this.recursos.getPeriodoActual(), mes: this.recursos.getMesActual()}
  config: ConfigHeaderContabilidad = { showFechas: false, showSire: false, showProveedor: false, showAsiento: false, showMesTodos:false }

  opcionesDropdown = (row: any) => {
    const funciones: RetencionFunciones = {
      descontabilizar: (r) => this.anularDescontabilizar(r, CONTABILIDAD_ACTIONS.DESCONTABILIZAR),
      contabilizar: (r) => this.openModal(r, MANTENIMIENTO.CONTABILIZAR),
      modificar: (r) => this.openModal(r, MANTENIMIENTO.UPDATE),
      anular: (r) => this.anularDescontabilizar(r, CONTABILIDAD_ACTIONS.ANULAR),
      imprimirContabilizado: (r) => this.impresion(r),
      imprimirConstancia: (r) => this.impresionesContabilidad.printConstanciaRetencionPDF(r.numint),
      updateCDR: (r) => this.updateCDR(r),
      sendSunat: (r) => this.sendSunat(r),
      downloadXML: (r) => this.download(r,1),
      downloadCDR: (r) => this.download(r,2),
      downloadPDF: (r) => this.descargasContabilidad.downloadConstanciaRetencionPDF(r.numint, `${this.getTitleFile(r)}.pdf`)
    }
    return opcionesRetenciones(row, funciones)
  }

  opcionesDropdownNuevo(): DropdownOption[] {
    return [
      { text: 'Retención', icon: 'agregar', action: () => this.goToNuevo() },
      { text: 'Retención extemporanea', icon: 'agregar', action: () => this.goToNuevo(true) },
    ]
  }

  ngOnInit(): void {
    this.store_permiss.setValidation(true)
    const filtroData = StorageService.getFiltro()
    if (!filtroData || filtroData.id !== ID_RETENCION) return
    this.sender = filtroData.filtros
    this.facade_permiss.setContext(this.sender)
    this.buscar()
  }

  private readonly eventHandlers = {
    [TABLE_EVENTS.DOUBLE_CLICK]: (data: RetencionResponse) => this.impresion(data),
    [TABLE_EVENTS.RIGHT_CLICK]: (data: RetencionResponse) => this.openModal(data, MANTENIMIENTO.UPDATE),
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers[usecase]
    handler?.(data)
  }

  goToNuevo(isExtemporanea: boolean = false) {
    this.handleHistorial(MANTENIMIENTO.REGISTRO)
    const { libro, periodo, mes } = this.sender
    if(!isExtemporanea){
      this.router.navigate([`${pathRegistroRetencion}`], { queryParams: { context: `${libro}-${periodo}-${mes}` } })
      return
    }
    this.router.navigate([`${pathRegistroRetencion}`], { queryParams: { context: `${libro}-${periodo}-${mes}`, tipo:'extemporanea' } })
  }

  private handleHistorial(usecase:MANTENIMIENTO) {
    this.sender = {...this.facade_permiss.inverseContext(this.sender)}
    setStorageContabilidad(this.sender, usecase, ID_RETENCION )
  }

  buscar(reload: boolean = false) {
    this.sender = {...this.facade_permiss.inverseContext(this.sender)}
    this.service.findAll(this.sender).subscribe({
      next: (res) => {
        this.dataList.set(res)
        if(reload) this.withFiltro.set(false)
      },
      error: () => handleEmptyResult(this.dataList, this.withFiltro, this.toast)
    })
  }

  async anularDescontabilizar(row: RetencionResponse, usecase: CONTABILIDAD_ACTIONS) {
    const { numint } = row
    const html = `¿Estas seguro de ${CONTABILIDAD_ACTIONS[usecase]} la retención <br> <b>${numint}</b>?`
    const confirm = await this.alertConfirmation.mostrarModalConfirmacion({ texto: html, showTextarea: false })
    if (!confirm) return
    const api = usecase == CONTABILIDAD_ACTIONS.ANULAR ? this.manager.anular(numint) : this.manager.descontabilizar(numint)
    const [error, _] = await to(firstValueFrom(api))
    if(error) {
      handleErrorsApi(error, this.alertErrorService)
      return
    }
    handleSuccessApi(this.toast, () => this.buscar())
  }

  impresion(row: RetencionResponse) {
    const { libro, periodo, mes, asiento, situac} = row
    if(situac != SITUACIONES.CONTABILIZADO){
      this.toast.error('Error', 'Solo se pueden imprimir retenciones contabilizadas.')
      return
    }
    this.impresionesContabilidad.printAsientoContabilizadoPDF( libro, periodo , mes, asiento)
  }

  sendSunat(row: RetencionResponse) {
    this.sunatActions.enviarSunat(TIPO_DOCUMENTO.RETENCION, row.numint, message => this.toast.success('Éxito', message))
  }

  updateCDR(row: RetencionResponse) {
    this.sunatActions.actualizarCDR(TIPO_DOCUMENTO.RETENCION, row.numint, message => this.toast.success('Éxito', message))
  }

  download(row: RetencionResponse,usecase:number) {
    const title = this.getTitleFile(row)
    if(usecase == 1){
      this.descargasSunat.downloadXMLZipPorDocumento(TIPO_DOCUMENTO.RETENCION, row.numint, title)
      return
    }
    this.descargasSunat.downloadCDRZipPorDocumento(TIPO_DOCUMENTO.RETENCION, row.numint, title)
  }

  getTitleFile = (row:RetencionResponse) => `${this.sesion.getRuc()}-20-${row.serie}-${row.numero}`
  
  openModal(row: RetencionResponse, usecase:MANTENIMIENTO = MANTENIMIENTO.UPDATE) {
    const modificable = [SITUACIONES.LIBRE, SITUACIONES.EN_PROCESO].includes(row.situac) && !row.doccaja
    if(!modificable) return
    this.modalsContabilidad.openContabilizarEditRetencion(row.numint, usecase, (result:boolean) => this.modalResolver(row.numint, usecase, result))
  }

  modalResolver(numint:number, usecase:MANTENIMIENTO, result:boolean) {
    if(!result) return
    if(usecase == MANTENIMIENTO.UPDATE) {
      this.buscar(true)
      return
    }
    this.manager.contabilizar(numint).subscribe({
      next:() => {
        this.toast.success('Éxito', 'La retención ha sido contabilizada correctamente.')
        this.buscar(true)
      },
      error:(err) => handleErrorsApi(err, this.alertErrorService),
    })
  }
}
