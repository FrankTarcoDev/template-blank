import { Component, HostListener, inject, input, output, signal, computed, effect } from '@angular/core';
import { NgbDropdownModule, NgbModal, NgbOffcanvas, NgbOffcanvasRef } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';
import { SesionService, StorageService } from 'core-tsi';
import { ThemeService } from '@layout/data-access/theme.service';
import { LogoutSender } from '@auth/models/logout-sender.model';
import { AuthService } from '@auth/data-access/auth.service';
import { environment } from '@environment/environment';
import { CommonModule } from '@angular/common';
import { configModal, handleResource, ToastService } from 'ng-components-tsi';
import { NAME_PROYECTO } from '@auth/utils/constantes';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { ModalsCxcService } from '@cuentas-cobrar/planilla-shared/data-access/modals-cxc.service';
import { ModalsCxpService } from '@cuentas-pagar/cuenta-por-pagar-shared/data-access/modals-cxp.service';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { HeaderUiService } from '@layout/service/header-ui-service';
import { ImpresionesComercialLogisticaService } from '@shared/modulos/comercial-logistica/data-access/impresiones-comercial-logistica.service';
import { ENV, formatDecimal } from "shared-tsi";
import { ROLES_USER } from '@shared/utils/constantes';
import { buildVersionDate, buildVersionNumber } from '@environment/version';
import { TipoCambioService } from '../../../modulos/archivos/tipo-cambio/data-access/tipo-cambio.service';
import { RecursosService } from '@shared/data-access/recursos.service';
import { optionsValidos } from '@layout/utils/accesos';
import { DocumentosPendientesTSIService } from '@layout/service/documentos-pendientes-tsi.service';
import { NotificacionWebSocketService } from 'notifications/data-access/notificacion.websocket.service';
import { NotificacionService } from 'notifications/data-access/notificacion.service';
import { tsiResource } from '@shared/utils/general/utils-mover-update';
import { NotificacionStoreService } from 'notifications/data-access/notificacion-store';
import { MarkReadNotificacion, NotificacionSocketIO } from 'notifications/models/notificacion-socketio.model';
import { SITUACIONES_PLANILLA } from '@shared/utils/general/constantes-cxc';
import { CONSULTAS_HEADER, MANTENIMIENTO_HEADER, MOVIMIENTOS_HEADER } from './vertical-header.component.cons';

@Component({
  selector: 'app-vertical-header',
  imports: [NgbDropdownModule, CommonModule],
  templateUrl: './vertical-header.component.html',
  styleUrl: './vertical-header.component.scss'
})

export class VerticalHeaderComponent {

  private router = inject(Router)
  private authService = inject(AuthService)
  private tipoCambioService = inject(TipoCambioService)

  private readonly notificacionService = inject(NotificacionService)
  readonly notificacionStoreService = inject(NotificacionStoreService)
  readonly serviceSocket = inject(NotificacionWebSocketService)

  private readonly documentosPendientesTSIService = inject(DocumentosPendientesTSIService)
  private readonly modalService = inject(NgbModal)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly modalsArchivosService = inject(ModalsArchivosService)
  private readonly modalsCxcService = inject(ModalsCxcService)
  private readonly modalsCxpService = inject(ModalsCxpService)
  private readonly headerUiService = inject(HeaderUiService)
  private readonly impresionesComercialLogisticaService = inject(ImpresionesComercialLogisticaService)
  private readonly sesion = inject(SesionService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)
  private readonly themeService = inject(ThemeService)
  private readonly offcanvasService = inject(NgbOffcanvas)

  produccion = environment.production
  $theme = this.themeService.$theme
  versionApp = `Versión ${buildVersionDate ?? ''} ${buildVersionNumber ?? ''}`
  envClass = ENV[environment.name.toUpperCase()] || 'prod'
  emitirToogle = output<void>()
  isScrolled = input<boolean>(false)
  isSidebarOpen = input<boolean>(false)

  nameProyecto = NAME_PROYECTO
  userName = this.sesion.getSession().nombres ?? ''
  empresaName = this.sesion.getSession().empresa ?? ''

  typeDocumento = this.headerUiService.typeDocumento
  numint = this.headerUiService.numintDocumento

  accesosList = this.sesion.getAccesos().filter((acc: any) => acc.codmod == 0)

  modulosList = computed(() => this.sesion.getSession().modulos)
  haveModulo12 = computed(() => { return this.modulosList().some((mod: any) => mod.codmod == 12) })

  refreshTc = signal<number>(null)
  rxTipoCambio = handleResource(() => this.tipoCambioService.getTipoCambioWithoutSpinner(this.recursos.getFechaActual()), this.refreshTc)

  tipocambioList = computed(() => {
    const tc = this.rxTipoCambio.value()
    return [
      { icon: 'fas fa-coins', label: 'TC. Compra:', value: formatDecimal(tc?.compra ?? 0, '1.3-3') },
      { icon: 'fas fa-coins', label: 'TC. Venta:', value: formatDecimal(tc?.venta ?? 0, '1.3-3') },
      { icon: 'fas fa-coins', label: 'F. Compra:', value: formatDecimal(tc?.fcompra ?? 0, '1.3-3') },
      { icon: 'fas fa-coins', label: 'F. Venta:', value: formatDecimal(tc?.fventa ?? 0, '1.3-3') }
    ]
  })

  mantenimientosBase = MANTENIMIENTO_HEADER(this.modalsArchivosService)
  mantenimientosList = computed(() => { return this.mantenimientosBase.filter(op => optionsValidos(this.accesosList, op.label)) })
  haveMantenimientos = computed(() => this.mantenimientosList().length > 0)

  consultasBase = CONSULTAS_HEADER(this.modalsArchivosService)
  consultasList = computed(() => { return this.consultasBase.filter(op => optionsValidos(this.accesosList, op.label)) })
  haveConsultas = computed(() => this.consultasList().length > 0)

  movimientosBase = MOVIMIENTOS_HEADER(this, this.modalsComercialLogisticaService, this.modalsCxcService, this.modalsCxpService)
  movimientosList = computed(() => { return this.movimientosBase.filter(op => optionsValidos(this.accesosList, op.label)) })
  haveMovimientos = computed(() => this.movimientosList().length > 0)

  busquedasBase = [
    { icon: 'fas fa-search', label: 'Páginas', accion: () => this.openBusquedaComponentes() },
    { icon: 'fas fa-search', label: 'Documentos', accion: () => this.openBusquedaGeneral() }
  ]
  busquedasList = computed(() => this.busquedasBase)
  haveBusquedas = computed(() => this.busquedasList().length > 0)

  haveDeudasPendientes = this.documentosPendientesTSIService.haveDeudas

  accentColor = environment.production ? '#398bf7' : '#c50048'

  tooltip = signal<{ text: string; x: number; y: number } | null>(null)

  @HostListener('document:click')
  onDocumentClick() { this.tooltip.set(null) }

  showTooltip(event: MouseEvent, text: string) {
    if (!text) return
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
    this.tooltip.set({ text, x: rect.right + 4, y: rect.top + rect.height / 2 })
  }

  hideTooltip() { this.tooltip.set(null) }

  rxNotificaciones = tsiResource(() => this.notificacionService.findAll(true))

  offcanvasRef: NgbOffcanvasRef

  constructor() {
    effect(() => {
      if (this.rxNotificaciones.success()) {
        this.notificacionStoreService.set(this.rxNotificaciones.data().filter(n => n.situac != SITUACIONES_PLANILLA.ANULADA))
      }
    })
  }

  ngOnInit() {
    this.serviceSocket.initSockect()
  }

  async openConsultaKardexArticulo() {
    const { MdConsultaKardexArticuloComponent } = await import('@shared/modals/comercial-logistica/features/md-consulta-kardex-articulo/md-consulta-kardex-articulo.component')
    this.modalService.open(MdConsultaKardexArticuloComponent, configModal('xl'))
  }

  async openConsultaEtiqueta() {
    const { MdConsultaEtiquetaComponent } = await import('@shared/modals/comercial-logistica/features/md-consulta-etiqueta/md-consulta-etiqueta.component')
    this.modalService.open(MdConsultaEtiquetaComponent, configModal('xl'))
  }

  async openConsultaEtiquetaResumida() {
    const { MdConsultaEtiquetaResumidaComponent } = await import('@shared/modals/comercial-logistica/features/md-consulta-etiqueta-resumida/md-consulta-etiqueta-resumida.component')
    this.modalService.open(MdConsultaEtiquetaResumidaComponent, configModal('xl'))
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (this.modalService.hasOpenModals()) return
    if (event.key == 'F2') { event.preventDefault(), this.openBusquedaComponentes() }
    if (event.key == 'F3') { event.preventDefault(), this.openBusquedaGeneral() }
    if (this.sesion.getSession().rolId == ROLES_USER.DEVELOPER) {
      if (event.key == 'F4') { event.preventDefault(), this.openBusquedaApiPaths() }
    }
  }

  async openBusquedaComponentes() {
    const { MdBuscarComponentesComponent } = await import('@layout/features/md-buscar-componentes/md-buscar-componentes.component')
    this.modalService.open(MdBuscarComponentesComponent, configModal('md'))
  }

  async openBusquedaGeneral() {
    const { MdBuscarGeneralComponent } = await import('@layout/features/md-buscar-general/md-buscar-general.component')
    this.modalService.open(MdBuscarGeneralComponent, configModal('xs'))
  }

  async openBusquedaApiPaths() {
    const { MdBuscarApipathComponent } = await import('@layout/features/md-buscar-apipath/md-buscar-apipath.component')
    this.modalService.open(MdBuscarApipathComponent, configModal())
  }

  async openFacturasPendientes() {
    const { MdDocumentosPendientesTsiComponent } = await import('@layout/features/md-documentos-pendientes-tsi/md-documentos-pendientes-tsi.component')
    this.modalService.open(MdDocumentosPendientesTsiComponent, configModal('lg'))
  }

  async openPanelControl() {
    const { MdPanelControlComponent } = await import('@shared/modals/general/features/md-panel-control/md-panel-control.component')
    this.modalService.open(MdPanelControlComponent, configModal('lg'))
  }

  onOpenTipoCambio(isOpen: boolean) { if (isOpen) this.refreshTc.update(v => (v ?? 0) + 1) }

  copyTipoCambio(value: string) {
    if (!value) return
    navigator.clipboard.writeText(value).then(() => { this.toast.success('Éxito', 'Se copió correctamente al portapapeles.') })
  }

  printDocument() { this.impresionesComercialLogisticaService.printPorTipoDocumentoComercialLogisticaPDF(this.typeDocumento(), this.numint()) }

  closeSession() {
    const session = this.sesion.getSession()
    if (session) {
      StorageService.clearStorage()
      this.router.navigateByUrl('/login')
      const sender: LogoutSender = { coduser: session.coduser, id: session.idSesion, id_cia: session.id_cia }

      this.authService.logout(sender).subscribe({
        next: () => {
          this.serviceSocket.disconnect()
          this.toast.info('Cerrar sesión', 'Se cerró la sesión correctamente.')
        },
        error: () => { this.toast.error('Error', 'Ocurrió un error al cerrar la sesión.') }
      })
    }
  }

  setTheme(theme: string) { this.themeService.setTheme(theme) }

  adjustPanel = async () => {
    const { NotificacionesComponent } = await import('notifications/features/notificaciones/notificaciones.component')
    if (this.offcanvasRef) this.offcanvasRef.dismiss()
    let panelClass = 'notification-width'
    this.offcanvasRef = this.offcanvasService.open(NotificacionesComponent, { position: 'end', panelClass })
    this.offcanvasRef.shown.subscribe(() => {
      this.markAsRead(this.notificacionStoreService._notifications())
    })
  }

  markAsRead(notifications: NotificacionSocketIO[]) {
    const count = this.notificacionStoreService._contador()
    if (count == 0) return
    const pendientes = notifications.map(n => n.id)
    const sender: MarkReadNotificacion = { notificaciones: pendientes }
    this.notificacionService.markAsRead(sender).subscribe({
      next: () => this.notificacionStoreService.markAsRead()
    })
  }
}