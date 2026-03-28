import { Component, computed, HostListener, inject, input, model, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe, NgClass, NgTemplateOutlet } from '@angular/common';
import { EMPTY } from 'rxjs';
import { AlertErrorService, ButtonComponent, ClaseCabecera, DetalleCredito, DobleInputComponent, DropdownOption, handleErrorsApi, InputClaseComponent, InputComponent, Motivos, NavTabsComponent, Recursos, TabItemComponent, ToastService, SwitchActivoComponent, handleResource, showError, InputRadioComponent, DropdownMenuComponent, FilterToggleComponent } from 'ng-components-tsi';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { ClienteService } from '@cliente/mantenimiento/data-access/cliente.service';
import { keyComercial } from '@comercial/shared/utils/constantes';
import { DocumentosTipo, SesionService } from 'core-tsi';
import { SharedComercialLogisticaService } from '@shared/data-access/comercial-logistica/shared-comercial-logistica.service';
import { FACTORES, fechaActual, getValueOfList, ItemGenerico, MANTENIMIENTO, obtenerTipoClases, validarVacioAndNull } from 'shared-tsi';
import { ModalsCxcService } from 'modulos/cuenta-por-cobrar/planilla-shared/data-access/modals-cxc.service';
import { manejarWithComercialLogistica } from '@shared/modulos/comercial-logistica/helper/manejar-with-comercial';
import { TipoCambioAutomaticoService } from 'modulos/archivos/tipo-cambio/data-access/tipo-cambio-automatico.service';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';
import { extraerHora } from '@shared/modulos/comercial-logistica/utils/funciones';
import { HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { OrdenCompra } from '@shared/models/detalle-documento/documento-response.model';
import { Clase } from '@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model';
import { TransportistaModal } from '@shared/modals/comercial-logistica/features/md-add-edit-transportista/models/transportista-modal';
import { DetalleDocumentoService } from '@shared/data-access/detalle-documento/detalle-documento.service';
import { buttonDocPadreComercial, buttonDocRelacion, optionsDropdownDocPadreComercial, optionsDropdownDocRelacion } from '@comercial/shared/utils/button-properties';
import { tabCabeceraDocumentoComercial } from './utils/tabs-cabecera-documento-comercial';
import { configDocAyuda, configInputsComercial, docsConClaseDocPadreOrdenPedidoComercial, docsConCobrador, docsConMotingTrue, docsSinClasesComercial, documentosTipoFiltroConstComercial, nombreReferenciaComercial, serviciosEjecutarComercial, titleComercialComponent } from './utils/configuracion-comercial';
import { VentasFacturaGuiaManagerService } from '@comercial/ventas-factura-guia/data-access/ventas-factura-guia-manager.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { CabeceraDocumentoComercialEffectsService } from './data-access/cabecera-documento-comercial-effects.service';
import { ClienteComercialStoreService } from './store/cliente-comercial-store.service';
import { SerieComercialStoreService } from './store/serie-comercial-store.service';
import { MotivoComercialStoreService } from './store/motivo-comercial-store.service';
import { TransportistaComercialStoreService } from './store/transportista-comercial-store.service';
import { CobradorComercialStoreService } from './store/cobrador-comercial-store.service';
import { ComprobanteOrigenComponent } from './ui/comprobante-origen/comprobante-origen.component';
import { VencimientosComponent } from './ui/vencimientos/vencimientos.component';
import { HeaderUiService } from '@layout/service/header-ui-service';
import { DatosExportacionComponent } from './ui/datos-exportacion/datos-exportacion.component';
import { FORM_INFO_REGISTER_COMERCIAL } from '@comercial/shared/utils/configuracion';
import { DOCS_AYUDA_GENERAL } from '@shared/modulos/comercial-logistica/utils/constantes';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { dropdownAnimationV2 } from '@directive/animaciones/fade-animation';

@Component({
  selector: 'app-cabecera-documento-comercial',
  imports: [FormsModule, InputComponent, DobleInputComponent, DobleInputBuscarComponent, NavTabsComponent,
    TabItemComponent, InputClaseComponent, ButtonComponent, NgTemplateOutlet, NgClass, InputRadioComponent, SwitchActivoComponent, DropdownMenuComponent, ComprobanteOrigenComponent, VencimientosComponent, DatosExportacionComponent,FilterToggleComponent],
  templateUrl: './cabecera-documento-comercial.component.html',
  providers: [DecimalPipe],
  animations: [dropdownAnimationV2]
})

export class CabeceraDocumentoComercialComponent {

  private clienteService = inject(ClienteService)
  private detalleDocumentoService = inject(DetalleDocumentoService)
  private headerUiService = inject(HeaderUiService)

  readonly clienteStoreService = inject(ClienteComercialStoreService)
  readonly serieStoreService = inject(SerieComercialStoreService)
  readonly motivoStoreService = inject(MotivoComercialStoreService)
  readonly transportistaStoreService = inject(TransportistaComercialStoreService)
  readonly cobradorStoreService = inject(CobradorComercialStoreService)

  private readonly cabeceraDocumentoEffectsService = inject(CabeceraDocumentoComercialEffectsService)
  private readonly tipoCambioAutomaticoService = inject(TipoCambioAutomaticoService)
  private readonly sharedComercialLogisticaService = inject(SharedComercialLogisticaService)
  private readonly modalArchivosService = inject(ModalsArchivosService)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly modalCxcService = inject(ModalsCxcService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)
  private readonly ventasFacturaGuiaManagerService = inject(VentasFacturaGuiaManagerService);

  cleanAll = output<void>()
  tipoDocumento = model<number>(100)

  numint = input<number>(null)
  fechaAlerta = input<string>(null)
  keyDocumento = input<keyComercial>(keyComercial.COTIZACION)
  nombreTipoDocumento = computed(() => titleComercialComponent[this.keyDocumento() ?? keyComercial.COTIZACION])
  buttonReferencia = computed(() => nombreReferenciaComercial[this.keyDocumento() ?? keyComercial.COTIZACION])
  configuraciones = computed(() => configInputsComercial[this.keyDocumento() ?? keyComercial.COTIZACION])
  documentosTipoFiltro = computed(() => documentosTipoFiltroConstComercial[this.keyDocumento() ?? keyComercial.COTIZACION])

  altoObservacion = { 100: 6, 101: 3, 102: 4, 1: 5, 3: 5, 7: 5, 8: 5 }
  includeComprobante = [1, 3, 7]
  includeAnticipo = []
  dontIncludeClases = docsSinClasesComercial
  dontIncludeButtonReferencia = []
  dontIncludeMotivos = []
  includeDocPadreOrdenPedido = docsConClaseDocPadreOrdenPedidoComercial
  includeGlosa = [keyComercial.COMPROBANTE_VENTAS, keyComercial.COMPROBANTE_DEVOLUCION_RECARGO];
  includeComprobantesOrigen = [keyComercial.COMPROBANTE_DEVOLUCION_RECARGO];
  includeVencimientos = [keyComercial.COMPROBANTE_VENTAS, keyComercial.COMPROBANTE_DEVOLUCION_RECARGO];
  includeDatosExportacion = [keyComercial.COMPROBANTE_VENTAS, keyComercial.COMPROBANTE_DEVOLUCION_RECARGO];

  recursos = model<Recursos>({})
  igvList: ItemGenerico[] = [
    { codigo: true, descri: 'Sí' },
    { codigo: false, descri: 'No' }
  ]
  identidadesList = this.sesion.getIdentidades()
  almacenesList = this.sesion.getAlmacenes()
  inventariosList = this.sesion.getInventarios()
  cobradoresList = this.cobradorStoreService.cobradoresList
  comprobantesList: DocumentosTipo[] = []
  comprobantesOrigenList: DocumentosTipo[] = this.sesion.getDocumentosTipo()

  disabledCliente = model<boolean>(false)
  disabledMoneda = model<boolean>(false)
  disabledForAnticipo = signal<boolean>(false)

  dataSender = model<HeaderDataSender>()
  dataSaldoCliente = model<DetalleCredito>()
  isUpdate = input<boolean>(false)
  isReutilizar = input<boolean>(false)
  isPadre = input<boolean>(false)
  dataDocumento = input<DocumentosCab>()
  haveDataDocumento = computed(() => !!this.dataDocumento())
  recursosListo = signal<boolean>(false)
  generarAnticipo = model<boolean>(false)
  clean = model<boolean>(false)
  back = model<boolean>(false)
  emitirDocPadre = output<{ tipdoc: number; codmon: string; codcli: string; descli: string; disabledCliente: boolean, isHrPedido?: boolean, isDocOrigen?: boolean }>()

  tipinvdes = signal<number>(1)
  almacenesComputed = computed(() => !this.tipinvdes() ? [] : this.almacenesList.filter(item => item.tipinv == this.tipinvdes() /*&& item.codsuc == this.sesion.getSucursalSelected()*/))

  widthColOne = signal<number>(140)
  widhtColTwo = signal<number>(window.innerWidth >= 767 ? 120 : 140)
  widthResponsive = signal<boolean>(window.innerWidth >= 992)
  factorEditaVendedor = signal<boolean>(false)
  factorProcesaFacturacion = signal<number>(null)
  activeTab = signal<number>(1)

  dataTab = tabCabeceraDocumentoComercial
  configServices = serviciosEjecutarComercial
  isInit: boolean = true
  claseAnticipo: boolean = false

  clasesCabecera = handleResource(() => this.handleApiClases(), this.tipoDocumento)

  buttonListDocPadre = buttonDocPadreComercial
  buttonListDocRelacion = buttonDocRelacion
  typesDocPadre = [
    { value: 1, label: 'Factura' },
    { value: 3, label: 'Boleta' }
  ]
  rxProyectos = rxResource({
    loader: () => this.ventasFacturaGuiaManagerService.loadProyectos(this.tipoDocumento())
  });
  proyectos = computed(() => this.rxProyectos.value() ?? [])
  importeTotal = input<number | null>(null)
  inputs = FORM_INFO_REGISTER_COMERCIAL
  showDocPadre = computed(() => {
    const docAyuda = this.dataSender().docayuda
    if (!docAyuda) return false
    if (!DOCS_AYUDA_GENERAL.includes(docAyuda)) return false
    const docsEspecificos = configDocAyuda[this.keyDocumento()]
    if (!docsEspecificos) return false
    return docsEspecificos.includes(docAyuda)
  })
  withFiltro = model<boolean>(true)
  claseFiltro = computed(() => this.withFiltro() ? 'abierto' : 'cerrado')
  hasDetail = input<any[]>([])
  hasData = computed(() => this.hasDetail().length > 0)

  @HostListener('window:resize', ['$event'])
  onResize(event: any) { manejarWithComercialLogistica(event, this.widthColOne(), this.widthResponsive, this.widhtColTwo) }

  constructor() { this.cabeceraDocumentoEffectsService.initEffects(this) }

  ngOnInit(): void {
    this.getRecursos()
    if (!this.isUpdate()) {
      let fechaEnviar: string = this.fechaAlerta() ? this.fechaAlerta() : fechaActual
      this.tipoCambioAutomaticoService.obtenerTipoCambio(fechaEnviar, this.dataSender)
    }
    if (this.includeComprobante.includes(Number(this.tipoDocumento()))) {
      this.comprobantesList = this.sesion.getDocumentosTipo(this.documentosTipoFiltro())
    }
    this.factorEditaVendedor.set(this.getFactorModificaVendedor())
    this.factorProcesaFacturacion.set(this.getFactorProcesoFacturacion())
    this.clienteStoreService.isVisibleTabVencimientos.set(false)
    this.dataSender.update(data => ({ ...data, monigv: this.sesion.getFactorByKey(FACTORES.valorDeIGVEnVenta.key) }))
  }
  toggleFiltro() { this.withFiltro.set(!this.withFiltro()) }

  handleApiClases() {
    return this.configServices.clases.has(this.keyDocumento()) ? this.sharedComercialLogisticaService.findAllClasesByTipoDoc(this.tipoDocumento()) : EMPTY
  }

  handleApiCobrador() {
    return this.configServices.cobrador.has(this.keyDocumento()) ? this.cobradorStoreService.getCobradores() : EMPTY
  }

  getClase(data: ClaseCabecera): string {
    return obtenerTipoClases(data)
  }

  asignarClasesDefecto() {
    const clases = (this.clasesCabecera.value() ?? [])
    if (clases.length > 0) {
      const clasesDocumento: Clase[] = clases.map(item => {
        const nuevoItem: Clase = {
          clase: item.clase, codigo: '', descodigo: '',
          vreal: null, vstrg: '', vchar: '', vdate: null, vtime: '', ventero: null, vglosa: ''
        }
        return nuevoItem
      })

      this.dataSender.update(data => {
        data.clases = clasesDocumento
        return data
      })
    }
  }
  asignarClasesHerededas(clases: Clase[]) {
    const clasesBase = this.dataSender()?.clases ?? [];

    return clasesBase.map(item => {
      const claseHeredada = clases.find(c => c.clase == item.clase);
      return claseHeredada ? { ...item, ...claseHeredada } : item;
    });
  }

  opcionesDropdownCliente(): DropdownOption[] {
    return [
      {
        text: 'Revisar',
        condition: !this.disabledCliente(),
        action: () => this.modalArchivosService.openConsultaCliente(this.dataSender().codcli)
      },
      {
        text: 'Modificar',
        condition: !this.disabledCliente(),
        action: () => this.modalArchivosService.openConsultaCliente(this.dataSender().codcli, MANTENIMIENTO.UPDATE)
      },
      {
        text: 'Estado de cuenta',
        condition: !this.disabledCliente(),
        action: () => this.modalCxcService.openEstadoCuentaCliente(this.dataSender().codcli, this.dataSender().descli)
      }
    ]
  }

  get isMonedaDisabled(): boolean {
    return this.disabledMoneda() || !!this.fechaAlerta()
  }

  getFactorProcesoFacturacion = () => {
    return this.sesion.getFactorByKey(FACTORES.definirTipoDeHerencia.key)
  }

  getFactorModificaVendedor = () => {
    return this.sesion.getFactorByKey(FACTORES.vendedorNoModificableEnComercial.key)
  }

  getFactorMonedaDefectoListaPrecios = () => {
    return this.sesion.getFactorByKey(FACTORES.monedaDefectoListaPreciosComercial.key)
  }

  getTipoCambio() {
    this.tipoCambioAutomaticoService.obtenerTipoCambio(this.dataSender().femisi, this.dataSender)
  }

  validateNumero() {
    if (!validarVacioAndNull(this.dataSender().numero)) return showError(this.toast, 'Debe ingresar un número correcto.')
    return true
  }
  onTipoDocumentoChange(tipdoc: number) {
    this.tipoDocumento.set(tipdoc)
    this.getRecursos(tipdoc);
    this.clienteStoreService.permiteMostrarTabVencimientos(this.dataSender);
  }

  getRecursos(tipdoc?: number) {
    const moting = docsConMotingTrue.includes(this.keyDocumento())
    const peticion = tipdoc ? this.sharedComercialLogisticaService.findAllRecursosByTipoDoc(tipdoc, moting, 3) : this.sharedComercialLogisticaService.findAllRecursosByTipoDoc(this.tipoDocumento(), moting, 3);
    peticion.subscribe({
      next: (res) => this.handleRecursos(res),
      error: () => this.toast.error('Error', 'Ocurrió un error al cargar los recursos.')
    })
  }

  handleRecursos(result: Recursos) {
    this.recursos.set(result)
    this.establecerDefectos()
    this.recursosListo.set(true)
    if (docsConCobrador.includes(this.keyDocumento())) this.getCobradores()
    if (this.tipoDocumento() == 7) this.clienteStoreService.permiteMostrarTabVencimientos(this.dataSender);
  }

  getCobradores() {
    this.cobradorStoreService.getCobradores()
  }

  establecerDefectos() {
    this.manejarDataMotivo()
    this.serieStoreService.loadFromSerie(this.recursos().series)
    const transportistaDefecto = this.recursos().transportistas?.find(tra => (tra?.defaul ?? 'N') == 'S')
    this.dataSender.update(data => ({ ...data, serie: this.serieStoreService.serie(), observ: this.serieStoreService.observ(), codtrans1: transportistaDefecto?.codtra }))
    this.asignarTransportistaByCodigo(this.dataSender().codtrans1, 1)
    this.getSimbolo(true)
  }

  manejarDataMotivo = () => {
    this.motivoStoreService.manejarDataMotivo(this.dataSender().codmot, this.recursos().motivos, this.dontIncludeMotivos,
      this.keyDocumento(), (motivo) => this.establecerValoresMotivo(motivo), (value) => this.back.set(value))
  }

  establecerValoresMotivo(extraerMotivo: Motivos) {
    this.generarAnticipo.set(false)
    this.motivoStoreService.loadFromMotivo(extraerMotivo)
    this.dataSender.update(data => ({
      ...data,
      codmot: extraerMotivo.codmot,
      generaPercepcion: this.motivoStoreService.generaPercepcion(),
      codmon: this.motivoStoreService.codmon(),
      incigv: this.motivoStoreService.incigv(),
      permiteAdicionaDetalle: this.motivoStoreService.permiteAdicionaDetalle(),
      obligaTransportista: this.motivoStoreService.obligaTransportista(),
      recargoConsumo: this.motivoStoreService.recargoConsumo(),
      monigv: this.motivoStoreService.monigv(),
      docayuda: this.motivoStoreService.docayuda(),
      docayudapv: this.motivoStoreService.docayudapv(),
      esDocPadreOrdenPedido: this.includeDocPadreOrdenPedido.includes(this.keyDocumento()) && this.motivoStoreService.esDocPadreOrdenPedido(),
      permiteHerenciaDocOrigen: this.motivoStoreService.permiteHerenciaDocOrigen(),
      showAlmacenDestino: this.motivoStoreService.showAlmacenDestino(),
      clase52TipoTraslado: this.motivoStoreService.clase52TipoTraslado()
    }))
    if (!this.motivoStoreService.showAlmacenDestino()) this.dataSender.update(data => ({ ...data, almacenDestino: null }))
    if (this.disabledCliente() && this.motivoStoreService.isAnticipo()) this.generarAnticipo.set(true)
    this.getSimbolo(true)
  }

  changeGlosaBySerie() {
    this.serieStoreService.changeGlosaBySerie(this.recursos().series, this.dataSender().serie)
    this.dataSender.update(data => ({ ...data, observ: this.serieStoreService.observ(), disabledNumdoc: this.serieStoreService.disabledNumdoc() }))
  }

  limpiar(event: boolean) {
    if (!event) this.limpiarDatos()
  }
  private _emitirDocPadreEvento(extra: Partial<{ isHrPedido: boolean; isDocOrigen: boolean }> = {}) {
    const { tipdocPadre, codmon, codcli, descli } = this.dataSender();
    this.emitirDocPadre.emit({
      tipdoc: tipdocPadre,
      codmon,
      codcli,
      descli,
      disabledCliente: this.disabledCliente(),
      ...extra
    });
  }

  handleDocPadre(tipoDocumento?: number) {
    if (tipoDocumento) {
      this.dataSender.update(data => ({ ...data, tipdocPadre: tipoDocumento }))
    } else {
      this.asignarDocAyuda()
    }
    this._emitirDocPadreEvento();
  }
  handleHrPedido() {
    this.dataSender.update(data => ({ ...data, tipdocPadre: 101 }));
    this._emitirDocPadreEvento({ isHrPedido: true });
  }
  handleDocOrigen() {
    this._emitirDocPadreEvento({ isDocOrigen: true });
  }

  optionsDocPadre(): DropdownOption[] {
    return optionsDropdownDocPadreComercial(
      (tipdoc) => this.handleDocPadre(tipdoc)
    )
  }
  optionsDocRelacion(): DropdownOption[] {
    return optionsDropdownDocRelacion(
      (tipdoc) => this.handleDocPadre(tipdoc)
    )
  }

  asignarDocAyuda(): void {
    const codmot = this.dataSender().codmot
    const motivo = this.recursos().motivos?.find(m => m.codmot == codmot)
    let tipdoc = motivo?.docayuda ?? null
    this.dataSender.update(data => ({ ...data, tipdocPadre: tipdoc }))
  }

  alertObtenerCorrelativo() {
    const { serie } = this.dataSender()
    this.detalleDocumentoService.getCorrelativoDocumento(this.tipoDocumento(), serie).subscribe({
      next: (res) => { this.toast.info('Información', `El correlativo de la serie "${serie}" que se generará es ${res.object}.`) },
      error: () => { this.toast.error('Error', 'Ocurrió un error al obtener el correlativo.') }
    })
  }

  manejarDataClient(data: any, isDelete?: boolean, cargaInicial?: boolean) {
    this.generarAnticipo.set(false)
    this.clienteStoreService.loadFromCliente(data, this.dataSender, isDelete, cargaInicial)
    if (this.isUpdate()) {
      this.clienteStoreService.disabledDirecciones.set(true)
    }
    this.getSaldoCliente(data.codcli)
    if (!cargaInicial && this.claseAnticipo) this.generarAnticipo.set(true)
    if (this.disabledCliente() && this.motivoStoreService.isAnticipo()) this.generarAnticipo.set(true)
    if (this.getFactorMonedaDefectoListaPrecios() && !this.isUpdate()) {
      const monedaListaPrecios = data.codmon;
      this.dataSender.update(prev => ({ ...prev, codmon: monedaListaPrecios }))
      this.getSimbolo(true)
    }
  }

  private limpiarDatos(): void {
    this.clienteStoreService.limpiarDatos(this.dataSender)
    this.transportistaStoreService.limpiarDatos()
    this.cobradorStoreService.limpiarDatos()
    this.dataSaldoCliente.set({})
    this.generarAnticipo.set(false)
  }

  getSimbolo(notCambio?: boolean) {
    if (!notCambio) {
      this.getTipoCambio()
    }
    const moneda = getValueOfList(this.recursos().monedas, this.dataSender().codmon, 'codmon')
    if (!moneda) return
    this.motivoStoreService.codmon.set(this.dataSender().codmon)
    this.dataSender.update(data => ({ ...data, simbolo: moneda.simbolo }))
  }

  getSaldoCliente(codcli: string) {
    this.clienteStoreService.loadSaldoByCliente(this.clienteService, codcli, (data) => this.dataSaldoCliente.set(data))
  }

  crearTitleClase(item: ClaseCabecera): string {
    return `${item.clase} ${item.descri}`
  }

  openOrdenGenerico() {
    const data: OrdenCompra = { fecha: this.dataSender().fechaOrdCompra, numero: this.dataSender().numeroOrdCompra, contacto: this.dataSender().contactoOrdCompra }
    this.modalsComercialLogisticaService.openOrdenGenerico(data, this.buttonReferencia(), (data: OrdenCompra) => this.handleOrdenCompra(data));
  }

  handleOrdenCompra(data: OrdenCompra) {
    const { fecha, numero, contacto } = data
    this.dataSender.update(update => ({ ...update, fechaOrdCompra: fecha, numeroOrdCompra: numero, contactoOrdCompra: contacto }))
  }

  cargarDataDesdePadre(doc: DocumentosCab, changeClases: boolean = true, isDocPadre: boolean = false) {
    this.clienteService.findClienteByCodigo(ARCHIVOS_TYPE.CLIENTE, doc.codcli, true).subscribe({
      next: (res) => {
        this.manejarDataClient(res, false, true)
        this.cargarDataPadre(doc, changeClases, isDocPadre)
        this.dataSender.update(data => ({
          ...data,
          dident: doc.dident ?? res.dident,
          razonc: doc.razonsocial ?? res.razonc,
          descli: doc.razonsocial ?? res.razonc
        }))
      },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  cargarDataPadre(doc: DocumentosCab, changeClases: boolean, isDocPadre: boolean) {
    const { codcli, codigotransportista1, codigotransportista2, codtra, codtec, codcob } = doc
    this.dataSender.update(data => ({
      ...data,
      codcli: doc.codcli,
      descli: doc.razonsocial,
      condipag: doc.codcpag,
      codtrans1: isDocPadre && this.keyDocumento() != keyComercial.COMPROBANTE_VENTAS && this.keyDocumento() != keyComercial.COMPROBANTE_DEVOLUCION_RECARGO ? data.codtrans1 : (doc.codigotransportista1 ?? doc.codtra),
      codtrans2: doc.codigotransportista2 ?? doc.codtec,
      codmot: this.isUpdate() ? doc.codmot : data.codmot,
      codven: Number(doc.codven),
      comentario: doc.presen ?? doc.comentario,
      ...(doc.contactoEmail ? { emailcontacto: doc.contactoEmail } : {}),
      ...(doc.contacto ? { contacto: doc.contacto } : {}),
      ...(doc.codcont ? { codigoContacto: doc.codcont } : {}),
      dident: doc.dident,
      direc: doc.direccion ?? doc.direc,
      codenv: doc.direccionEnvio?.codenv ?? doc.codenv ?? null,
      direc1: doc.direccionEnvio?.direc1 ?? null,
      femisi: this.isUpdate() ? doc.femisi : data.femisi,
      fentreg: isDocPadre ? fechaActual : doc.fentreg,
      horapactada: extraerHora(doc.horapactada),
      incigv: doc.incigv,
      codmon: doc.moneda,
      observ: doc.observ ?? doc.observacion,
      plaentreg: doc.plazoEntrega ?? doc.plaent,
      monigv: Number(doc.porigv),
      razonc: doc.razonsocial ?? doc.razonc,
      refere: doc.numped ?? doc.referencia,
      serie: this.isUpdate() ? doc.serie : data.serie,
      tident: doc.tident,
      tipcam: doc.tipcam,
      validez: doc.valide ?? doc.validez,
      clases:  this.asignarClasesHerededas(doc.clases),
      fechaOrdCompra: doc.ordenCompra?.fecha,
      numeroOrdCompra: doc.ordenCompra?.numero,
      contactoOrdCompra: doc.ordenCompra?.contacto,
      serieReplicado: doc.series,
      numeroReplicado: doc.numdoc,
      codcob: doc.codcob,
      descob: doc.descob,
      factura: doc.tipdoc == 1 ? doc.numero.toString() : null,
      fecFactura: doc.tipdoc == 1 ? doc.femisi : null,
      codigovehiculo: doc.codigovehiculo,
      ...(isDocPadre && doc.comprobanteOrigen ? { comprobanteOrigen: doc.comprobanteOrigen } : {})
    }))
    this.getSimbolo()
    if (!isDocPadre || this.keyDocumento() == keyComercial.COMPROBANTE_VENTAS || this.keyDocumento() == keyComercial.COMPROBANTE_DEVOLUCION_RECARGO) this.asignarTransportistaByCodigo(codigotransportista1 ?? codtra, 1)
    this.asignarTransportistaByCodigo(codigotransportista2 ?? codtec, 2)
    this.asignarCobradorByCodigo(codcob)
    this.disabledCliente.set(codcli ? true : false)
    this.disabledMoneda.set(true)
  }

  asignarTransportistaByCodigo = (codigo: number, key: number) => {
    this.transportistaStoreService.asignarTransportistaByCodigo(this.recursos().transportistas ?? [], codigo, key)
    this.dataSender.update(data => ({ ...data, destrans1: this.transportistaStoreService.nomTransportista(), destrans2: this.transportistaStoreService.nomTransportista2() }))
  }

  asignarCobradorByCodigo = (codigo: number) => {
    this.cobradorStoreService.asignarCobradorByCodigo(this.cobradoresList() ?? [], codigo)
    this.dataSender.update(data => ({ ...data, descob: this.cobradorStoreService.nomCobrador() }))
  }

  nuevoDoc(notHeader?: boolean) {
    this.clienteStoreService.isVisibleTabVencimientos.set(false)
    this.limpiarDatos()
    this.disabledCliente.set(false)
    this.establecerDefectos()
    this.asignarClasesDefecto()
    if (notHeader) {
      this.headerUiService.setTypeDocumento(null)
      this.headerUiService.setNumintDocumento(null)
    } else {
      this.headerUiService.setTypeDocumento(this.tipoDocumento())
      this.headerUiService.setNumintDocumento(this.numint())
    }
  }

  openDireccionEnvio() {
    const { codigoPuntoPartida, codPuntoPartida, ubigeoPuntoPartida, direccionPuntoPartida } = this.dataSender()
    this.modalsComercialLogisticaService.openDireccionEnvio(codPuntoPartida, ubigeoPuntoPartida, direccionPuntoPartida, (result: any) => {
      this.dataSender.update(data => ({ ...data, codPuntoPartida: result.id, ubigeoPuntoPartida: result.ubigeo, direccionPuntoPartida: result.direcc, codigoPuntoPartida: result.codigo }))
    }, codigoPuntoPartida)
  }

  openTransportista() {
    this.modalsComercialLogisticaService.openTransportista(this.dataSender().transportista, (result) => this.handleTransportista(result))
  }

  handleTransportista(data: TransportistaModal) {
    this.dataSender.update(update => ({ ...update, transportista: data }))
  }

  manejarDisabled() {
    if (this.generarAnticipo()) return true
    if (this.disabledMoneda() && (this.keyDocumento() == keyComercial.COMPROBANTE_VENTAS || this.keyDocumento() == keyComercial.COMPROBANTE_DEVOLUCION_RECARGO)) return true
    return this.isUpdate()
  }

  async openDireccionManual() {
    const { ubigeo, direccionManual, direc1 } = this.dataSender();
    this.modalsComercialLogisticaService.openDireccionManual(ubigeo, direccionManual, direc1, (result: any) => {
      this.dataSender.update(data => ({
        ...data, ubigeo: result.distrito.codigo, codenv: null, direc1: result.direccion, direccionManual: {
          departamento: result.departamento.codigo,
          provincia: result.provincia.codigo,
          distrito: result.distrito.codigo
        }
      }))
      if (result.direccion) {
        this.clienteStoreService.disabledDesenv.set(true)
      }
    });
  }
  limpiarDireccionEnvio(event: boolean) {
    if (!event) {
      this.dataSender.update(data => ({ ...data, ubigeo: null, direccionManual: null }))
    }
  }
  selectedDireccionEnvio(event: any) {
    if (event) {
      this.dataSender.update(data => ({ ...data, desenv: event.descri }))
    }
  }
}