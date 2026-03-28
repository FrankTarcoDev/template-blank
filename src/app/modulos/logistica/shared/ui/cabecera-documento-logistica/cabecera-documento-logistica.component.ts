import { Component, computed, HostListener, inject, input, model, output, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe, NgClass, NgTemplateOutlet } from '@angular/common';
import { EMPTY } from 'rxjs';
import { AlertErrorService, ButtonComponent, ClaseCabecera, DobleInputComponent, DropdownOption, handleErrorsApi, InputClaseComponent, Motivos, NavTabsComponent, Recursos, TabItemComponent, ToastService, handleResource, DropdownMenuComponent, InputRadioComponent, AlertConfirmationService, FilterToggleComponent, InputComponent } from 'ng-components-tsi';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { ClienteService } from '@cliente/mantenimiento/data-access/cliente.service';
import { SesionService } from 'core-tsi';
import { SharedComercialLogisticaService } from '@shared/data-access/comercial-logistica/shared-comercial-logistica.service';
import { FACTORES, getValueOfList, ItemGenerico, MANTENIMIENTO, obtenerTipoClases } from 'shared-tsi';
import { manejarWithComercialLogistica } from '@shared/modulos/comercial-logistica/helper/manejar-with-comercial';
import { TipoCambioAutomaticoService } from 'modulos/archivos/tipo-cambio/data-access/tipo-cambio-automatico.service';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { tabCabeceraDocumento } from './utils/tabs-cabecera-documento-logistica';
import { docsWithReferenciaContable, docsWithOutDisabledIgv, docsWithDisabledId, docsWithClases, docsWithOutDisabledMoneda, configServices, docsWithDisabledMotivo, docsWithAlmacenDestino, docsWithAlmacenDefecto, configDocAyuda, docsWithClaseOP, docsWithOutValidationAlmacenDestino, titleDocumento, configInputs, docsWithOutButtons, docsWithFilteredMotivos, docsWithDocOrigen, configDocOrigen, configLoadData, docsWithEmitAlmacenDefecto } from './utils/configuracion-logistica';
import { keyLogistica } from '../../utils/constantes';
import { CabeceraDocumentoLogisticaEffectsService } from './data-access/cabecera-documento-logistica-effects.service';
import { ClienteLogisticaStoreService } from './store/cliente-logistica-store.service';
import { ReferenciaContableLogisticaStoreService } from './store/referencia-contable-logistica-store.service';
import { SerieLogisticaStoreService } from './store/serie-logistica-store.service';
import { MotivoLogisticaStoreService } from './store/motivo-logistica-store.service';
import { TransportistaLogisticaStoreService } from './store/transportista-logistica-store.service';
import { VehiculoLogisticaStoreService } from './store/vehiculo-logistica-store.service';
import { buttonDocPadreLogistica, optionsDropdownDocPadreLogistica } from '../../utils/button-properties';
import { HeaderUiService } from '@layout/service/header-ui-service';
import { DOCS_AYUDA_GENERAL } from '@shared/modulos/comercial-logistica/utils/constantes';
import { InputConfigDocumentosCabLogistica } from './utils/input-config-documentos-cab-logistica';
import { handleReferenciaContableByCodigo, buildClasesDefecto } from '../../utils/funciones';
import { inputsLogistica } from '../../utils/configuracion';
import { ClienteResponse } from '@archivos/cliente/mantenimiento/models/cliente-response.model';
import { dropdownAnimationV2 } from '@directive/animaciones/fade-animation';
import { ConfigHerencia } from '@shared/modulos/comercial-logistica/models/config-herencia';
import { SwitchActivoComponent } from '@shared/utils/general/switch-activo/switch-activo.component';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';

@Component({
  selector: 'app-cabecera-documento-logistica',
  imports: [NgClass, FormsModule, NgTemplateOutlet, ButtonComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent, InputRadioComponent, SwitchActivoComponent, FilterToggleComponent, InputClaseComponent, NavTabsComponent, TabItemComponent, DropdownMenuComponent],
  templateUrl: './cabecera-documento-logistica.component.html',
  providers: [DecimalPipe],
  animations: [dropdownAnimationV2]
})

export class CabeceraDocumentoLogisticaComponent {

  private clienteService = inject(ClienteService)
  private headerUiService = inject(HeaderUiService)

  readonly clienteStoreService = inject(ClienteLogisticaStoreService)
  readonly referenciaContableStoreService = inject(ReferenciaContableLogisticaStoreService)
  readonly serieStoreService = inject(SerieLogisticaStoreService)
  readonly motivoStoreService = inject(MotivoLogisticaStoreService)
  readonly transportistaStoreService = inject(TransportistaLogisticaStoreService)
  readonly vehiculoStoreService = inject(VehiculoLogisticaStoreService)

  private readonly cabeceraDocumentoEffectsService = inject(CabeceraDocumentoLogisticaEffectsService)
  private readonly tipoCambioAutomaticoService = inject(TipoCambioAutomaticoService)
  private readonly sharedComercialLogisticaService = inject(SharedComercialLogisticaService)
  private readonly modalArchivosService = inject(ModalsArchivosService)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  tipoDocumento = input<number>(100)
  numint = input<number>(null)
  numintSignal = input<number>(null)

  keyDocumento = input<keyLogistica>(keyLogistica.REQ_COMPRA)
  titleDocumento = computed(() => titleDocumento[this.keyDocumento() ?? keyLogistica.REQ_COMPRA])
  configServices = configServices
  configInputs = computed(() => configInputs[this.keyDocumento() ?? keyLogistica.REQ_COMPRA])
  hasProveedor = computed(() => (Object.values(this.configInputs() ?? {}).flat() as InputConfigDocumentosCabLogistica[]).some(i => i.key == 'proveedor'))
  configDocAyuda = computed(() => configDocAyuda[this.keyDocumento() ?? keyLogistica.REQ_COMPRA])
  configDocOrigen = computed(() => configDocOrigen[this.keyDocumento() ?? keyLogistica.REQ_COMPRA])
  inputs = inputsLogistica

  docsWithDocOrigen = computed(() => docsWithDocOrigen.includes(this.keyDocumento()))
  docsWithOutButtons = computed(() => docsWithOutButtons.includes(this.keyDocumento()))
  docsWithClases = computed(() => docsWithClases.includes(this.keyDocumento()))
  docsWithReferenciaContable = computed(() => docsWithReferenciaContable.includes(this.keyDocumento()))
  docsWithClaseOP = computed(() => docsWithClaseOP.includes(this.keyDocumento()))
  docsWithAlmacenDefecto = computed(() => docsWithAlmacenDefecto.includes(this.keyDocumento()))
  docsWithAlmacenDestino = computed(() => docsWithAlmacenDestino.includes(this.keyDocumento()))
  docsWithEmitAlmacenDefecto = computed(() => docsWithEmitAlmacenDefecto.includes(this.keyDocumento()))
  docsWithOutValidationAlmacenDestino = computed(() => docsWithOutValidationAlmacenDestino.some(d => d.key == this.keyDocumento() && (!d.validateId || this.dataSender().id != 'I')))

  disabledCliente = model<boolean>(false)
  disabledClienteReferenciaContable = model<boolean>(false)
  disabledMoneda = model<boolean>(false)
  disabledIgv = computed(() => !docsWithOutDisabledIgv.includes(this.keyDocumento()) && (this.disabledMoneda() || this.haveDataDocumento()))
  disabledId = computed(() => docsWithDisabledId.includes(this.keyDocumento()))
  disabledMotivo = computed(() => docsWithDisabledMotivo.includes(this.keyDocumento()))
  disabledHeredado = input<boolean>(false)

  igvList: ItemGenerico[] = [
    { codigo: true, descri: 'Sí' },
    { codigo: false, descri: 'No' }
  ]
  tipoIdList: ItemGenerico[] = [
    { codigo: 'I', descri: 'Ingreso' },
    { codigo: 'S', descri: 'Salida' }
  ]
  tipoCompraList: ItemGenerico[] = [
    { codigo: 1, descri: 'Nacional' },
    { codigo: 2, descri: 'Importación' }
  ]
  condicionesPagoList = this.sesion.getSession().cPagosCompras
  identidadesList = this.sesion.getIdentidades()
  almacenesList = this.sesion.getAlmacenes()
  inventariosList = this.sesion.getInventarios()

  recursos = signal<Recursos>({})
  recursosReady = signal<boolean>(false)

  isInit: boolean = true
  isReutilizar = input<boolean>(false)
  isPadre = input<boolean>(false)
  isUpdate = input<boolean>(false)
  clean = model<boolean>(false)
  back = model<boolean>(false)

  dataDocumento = input<DocumentosCab>()
  haveDataDocumento = computed(() => !!this.dataDocumento())
  dataSender = model<HeaderDataSender>()

  activeTab = signal<number>(1)
  dataTab = tabCabeceraDocumento
  clasesInputs = handleResource(() => this.handleClasesInputs(), this.tipoDocumento)

  buttonDocPadreLogistica = buttonDocPadreLogistica
  showDocPadre = computed(() => {
    const docAyuda = this.dataSender().docayuda
    if (!docAyuda) return false
    if (!DOCS_AYUDA_GENERAL.includes(docAyuda)) return false
    const docsEspecificos = configDocAyuda[this.keyDocumento()]
    if (!docsEspecificos) return false
    return docsEspecificos.includes(docAyuda)
  })
  emitDocPadre = output<ConfigHerencia>()
  emitDocOrigen = output<ConfigHerencia>()

  tipinvDestino = signal<number>(1)
  tipinvDefecto = signal<number>(1)
  almacenesComputedDestino = computed(() => !this.tipinvDestino() ? [] : this.almacenesList.filter(item => item.tipinv == this.tipinvDestino()))
  almacenesComputedDefecto = computed(() => !this.tipinvDefecto() ? [] : this.almacenesList.filter(item => item.tipinv == this.tipinvDefecto() && item.codsuc == this.sesion.getSucursalSelected()))
  almacenesDestinoChange = output<any[]>()
  almacenesDefectoChange = output<any[]>()

  emitAlmDef = output<{ almacenDefecto: number }>()

  isTomaInventario = computed(() => [keyLogistica.INVENTARIO_APERTURA, keyLogistica.INVENTARIO_MENSUAL].includes(this.keyDocumento()))

  widthColOne = signal<number>(140)
  widhtColTwo = signal<number>(window.innerWidth >= 767 ? 120 : 140)
  widthResponsive = signal<boolean>(window.innerWidth >= 992)

  withFiltro = model<boolean>(true)
  claseFiltro = computed(() => this.withFiltro() ? 'abierto' : 'cerrado')
  hasDetail = input<any[]>([])
  hasData = computed(() => this.hasDetail().length > 0)

  iconDirecGeneral = this.clienteStoreService.buildIcon(this.clienteStoreService.tipoInputDirecGeneral)
  iconDirecCompra = this.clienteStoreService.buildIcon(this.clienteStoreService.tipoInputDirecCompra)
  iconContacto = this.clienteStoreService.buildIcon(this.clienteStoreService.tipoInputContacto)

  @HostListener('window:resize', ['$event'])
  onResize(event: any) { manejarWithComercialLogistica(event, this.widthColOne(), this.widthResponsive, this.widhtColTwo) }

  constructor() { this.cabeceraDocumentoEffectsService.initEffects(this) }

  ngOnInit(): void {
    this.getRecursos()
    if (!this.isUpdate()) this.tipoCambioAutomaticoService.obtenerTipoCambio(this.dataSender().femisi, this.dataSender)
    this.dataSender.update(data => ({ ...data, monigv: this.sesion.getFactorByKey(FACTORES.valorDeIGVEnVenta.key) }))
  }

  toggleFiltro() { this.withFiltro.set(!this.withFiltro()) }

  toggleButton(signal: WritableSignal<'text' | 'select'>) { signal.set(signal() == 'select' ? 'text' : 'select') }

  async confirmToClean() {
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({ texto: `¿Está seguro de realizar un nuevo documento?`, showTextarea: false })
    if (!motivo) return
    this.clean.set(true)
  }

  getTipoCambio() { this.tipoCambioAutomaticoService.obtenerTipoCambio(this.dataSender().femisi, this.dataSender) }

  handleClasesInputs() {
    return this.configServices.clases.has(this.keyDocumento()) ? this.sharedComercialLogisticaService.findAllClasesByTipoDoc(this.tipoDocumento()) : EMPTY
  }

  getClase(data: ClaseCabecera): string { return obtenerTipoClases(data) }

  buildClasesDefecto() { this.dataSender.update(data => ({ ...data, clases: buildClasesDefecto(this.clasesInputs.value()) })) }

  titleClases(item: ClaseCabecera): string { return `${item.clase} ${item.descri}` }

  emitAlmacen() {
    let value = this.dataSender().almacenDefecto
    if (this.almacenesComputedDefecto().length > 0) {
      const almacenDefecto = this.almacenesComputedDefecto().find(l => l.codalm == value)
      if (almacenDefecto) value = almacenDefecto.codalm
    }
    this.emitAlmDef.emit({ almacenDefecto: value })
  }

  getRecursos(isIngreso: string = 'I') {
    let moting = isIngreso == 'I' ? true : false
    this.sharedComercialLogisticaService.findAllRecursosByTipoDoc(this.tipoDocumento(), moting).subscribe({
      next: (res) => this.handleRecursos(res, moting),
      error: () => { this.toast.error('Error', 'Ocurrió un error al cargar los recursos.'), this.back.set(true) }
    })
  }

  handleRecursos(res: Recursos, moting: boolean = true) {
    this.recursos.set(res)
    this.buildRecursosDefecto(moting)
    this.recursosReady.set(true)
  }

  buildRecursosDefecto(moting: boolean = true) {
    this.serieStoreService.loadFromSerie(this.recursos().series, (value) => this.back.set(value))
    this.dataSender.update(data => ({
      ...data, serie: this.serieStoreService.serie(), codven: this.recursos()?.vendedores?.[0]?.codven ?? null, area: this.recursos()?.areas?.[0]?.codarea ?? null,
      observ: this.serieStoreService.observ(), id: moting ? 'I' : 'S', referenciaContable: { codcli: '' }
    }))
    this.handleMotivo()
    this.getSimbolo(true)
  }

  handleMotivo = () => {
    const filter = docsWithFilteredMotivos[this.keyDocumento()]
    if (filter) this.recursos.update(data => ({ ...data, motivos: data.motivos?.filter(m => Array.isArray(filter) ? filter.includes(m.codmot) : !filter.exclude.includes(m.codmot)) }))
    this.motivoStoreService.handleMotivo(this.dataSender().codmot, this.recursos().motivos, (motivo) => this.buildMotivoValues(motivo), (value) => this.back.set(value))
  }

  buildMotivoValues(motivo: Motivos) {
    this.motivoStoreService.loadFromMotivo(motivo, this.almacenesComputedDestino(), this.almacenesComputedDefecto())
    this.dataSender.update(data => ({
      ...data,
      monigv: this.motivoStoreService.monigv(),
      incigv: this.motivoStoreService.incigv(),
      codmot: motivo ? motivo.codmot : null,
      codmon: this.motivoStoreService.codmon(),
      destin: this.motivoStoreService.destin(),
      docayuda: this.motivoStoreService.docayuda(),
      generaPercepcion: this.motivoStoreService.generaPercepcion(),
      esDocPadreOrdenPedido: this.docsWithClaseOP() && this.motivoStoreService.esDocPadreOrdenPedido(),
      validaObligaOcFacGuia: this.motivoStoreService.validaObligaOcFacGuia(),
      showAlmacenDestino: this.motivoStoreService.showAlmacenDestino(),
      almacenDestino: this.motivoStoreService.almacenDestino() ?? this.almacenesComputedDestino()[0].codalm,
      almacenDefecto: this.motivoStoreService.almacenDefecto() ?? this.almacenesComputedDefecto()[0].codalm,
    }))
    if (this.isTomaInventario()) { this.dataSender.update(data => ({ ...data, tipinv: this.tipinvDefecto() })) }
    if (!this.motivoStoreService.showAlmacenDestino() && !this.docsWithOutValidationAlmacenDestino()) this.dataSender.update(data => ({ ...data, almacenDestino: null }))
    this.emitAlmacen()
  }

  handleDisabledMotivo() {
    if (this.disabledHeredado() && this.haveDataDocumento()) return true
    if (this.disabledMotivo()) return true
    if (this.disabledMoneda()) return true
    return this.isUpdate()
  }

  getSimbolo(notExecute?: boolean) {
    if (!notExecute) this.getTipoCambio()
    const moneda = getValueOfList(this.recursos().monedas, this.dataSender().codmon, 'codmon')
    if (!moneda) return
    this.motivoStoreService.codmon.set(moneda.codmon)
    this.dataSender.update(data => ({ ...data, simbolo: moneda.simbolo }))
  }

  getObservacionBySerie() {
    this.serieStoreService.getObservacionBySerie(this.recursos().series, this.dataSender().serie)
    this.dataSender.update(data => ({ ...data, observ: this.serieStoreService.observ(), disabledNumdoc: this.serieStoreService.disabledNumdoc() }))
  }

  handleDocAyuda(): void {
    const codmot = this.dataSender().codmot
    const motivo = this.recursos().motivos?.find(m => m.codmot == codmot)
    let tipdoc = motivo?.docayuda ?? null
    this.dataSender.update(data => ({ ...data, tipdoc: tipdoc }))
  }

  handleDocPadre(doc?: number) {
    if (doc) {
      this.dataSender.update(data => ({ ...data, tipdoc: doc }))
    }
    else {
      this.handleDocAyuda()
    }
    const payload: ConfigHerencia = { ...this.dataSender(), disabledCliente: this.disabledCliente() }
    this.emitDocPadre.emit(payload)
  }

  handleDocOrigen() {
    this.dataSender.update(data => ({ ...data, tipdoc: configDocOrigen[this.keyDocumento()] ?? null }))
    const payload: ConfigHerencia = { ...this.dataSender(), disabledCliente: this.disabledCliente() }
    this.emitDocOrigen.emit(payload)
  }

  optionsDocPadre(): DropdownOption[] { return optionsDropdownDocPadreLogistica((doc) => this.handleDocPadre(doc)) }

  optionsDropdownInterlocutorActions(): DropdownOption[] {
    const codcli = this.dataSender().codcli
    const open = (modo?: MANTENIMIENTO) => this.hasProveedor() ? this.modalArchivosService.openConsultaProveedor(codcli, modo) : this.modalArchivosService.openConsultaCliente(codcli, modo)
    const condition = !this.disabledCliente()
    return [
      { text: 'Revisar', condition, action: () => open() },
      { text: 'Modificar', condition, action: () => open(MANTENIMIENTO.UPDATE) }
    ]
  }

  loadDataGeneral(doc: DocumentosCab, changeClases: boolean = true, isDocPadre: boolean = false) {
    this.clienteService.findClienteByCodigo(doc.isProveedor ? ARCHIVOS_TYPE.PROVEEDOR : ARCHIVOS_TYPE.CLIENTE, doc.codcli, true).subscribe({
      next: (res) => {
        this.handleCliente(res, false, true, true)
        this.loadDataByDoc(doc, changeClases, isDocPadre, res)
      },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  loadDataByDoc(doc: DocumentosCab | null, changeClases: boolean = true, isDocPadre: boolean = false, res: ClienteResponse = null) {
    const loadFn = configLoadData[this.keyDocumento()]
    if (!loadFn) return
    const loadData = loadFn(this.dataSender(), doc, { changeClases, isDocPadre, res, isUpdate: this.isUpdate(), recursos: this.recursos(), sesion: this.sesion, clienteStoreService: this.clienteStoreService })
    this.dataSender.update(data => ({ ...data, ...loadData }))
    if (this.isTomaInventario()) {
      this.tipinvDefecto.set(doc?.optipinv ?? 1)
      this.dataSender.update(data => ({
        ...data,
        tipinv: this.tipinvDefecto(), almacenDefecto: (doc.codalm),
        numero: doc?.numdoc, numint: doc?.numint, situacNombre: doc?.situacNombre, periodo: doc?.periodo
      }))
    }
    this.disabledCliente.set(!!this.dataSender().codcli)
    this.disabledMoneda.set(!docsWithOutDisabledMoneda.includes(this.keyDocumento()))
    this.clienteStoreService.assignDirecciones(res, this.dataSender, true)
    this.clienteStoreService.assignDireccionEnvio(res, this.dataSender, true)
    this.clienteStoreService.assignContactoGeneralValueByEmail(this.dataSender, doc.contactoEmail)
    this.handleReferenciaContable()
    this.handleTransportistaByCodigo(this.dataSender().referenciaContable.codtra)
    this.handleVehiculoByCodigo(this.dataSender().referenciaContable.codveh)
    this.getSimbolo()
    this.emitAlmacen()
  }

  handleCliente(data: any, isDelete?: boolean, cargaInicial?: boolean, notAsignDirecciones: boolean = false) {
    this.clienteStoreService.loadFromCliente(data, this.dataSender, isDelete, cargaInicial, notAsignDirecciones)
  }

  handleDireccion = () => { this.clienteStoreService.handleDireccion(this.dataSender) }

  handleSede = () => { this.referenciaContableStoreService.handleSede(this.dataSender) }

  handleInventarioDefecto(tipinvdef: number) { this.dataSender.update(data => ({ ...data, tipinv: tipinvdef })) }

  handleReferenciaContable() {
    this.referenciaContableStoreService.loadReferenciaContable(this.dataSender, this.toast, this.haveDataDocumento())
    if (this.dataSender().referenciaContable.codcli) this.disabledClienteReferenciaContable.set(true)
  }

  handleTransportistaByCodigo = (codigo: number) => {
    handleReferenciaContableByCodigo(codigo, this.recursos().transportistas, this.transportistaStoreService.handleTransportistaByCodigo.bind(this.transportistaStoreService),
      this.transportistaStoreService.nomTransportista.bind(this.transportistaStoreService), 'destra', this.dataSender)
  }

  handleVehiculoByCodigo = (codigo: number) => {
    handleReferenciaContableByCodigo(codigo, this.recursos().vehiculos, this.vehiculoStoreService.handleVehiculoByCodigo.bind(this.vehiculoStoreService),
      this.vehiculoStoreService.nomVehiculo.bind(this.vehiculoStoreService), 'desveh', this.dataSender)
  }

  openDireccionEnvio() {
    const { codLugarEntrega, codigoLugarEntrega, ubigeoLugarEntrega, direccionLugarEntrega } = this.dataSender()
    this.modalsComercialLogisticaService.openDireccionEnvio(codLugarEntrega, ubigeoLugarEntrega, direccionLugarEntrega, (r: any) => {
      this.dataSender.update(data => ({ ...data, ubigeoLugarEntrega: r.ubigeo, direccionLugarEntrega: r.direcc }))
    }, codigoLugarEntrega)
  }

  newDocument(dontShow: boolean = false) {
    this.cleanDataGeneral()
    this.cleanDataReferencia()
    this.buildRecursosDefecto()
    this.buildClasesDefecto()
    if (dontShow) {
      this.headerUiService.setTypeDocumento(null)
      this.headerUiService.setNumintDocumento(null)
    } else {
      this.headerUiService.setTypeDocumento(this.tipoDocumento())
      this.headerUiService.setNumintDocumento(this.numint() ?? this.numintSignal())
    }
  }

  cleanGeneral(event: boolean) { if (!event) this.cleanDataGeneral() }

  cleanDataGeneral(): void {
    this.disabledCliente.set(false)
    this.disabledMoneda.set(false)
    this.clienteStoreService.cleanDataGeneral(this.dataSender)
    this.vehiculoStoreService.cleanVehiculo()
    this.transportistaStoreService.cleanTransportista()
  }

  cleanReferencia(event: boolean) { if (!event) this.cleanDataReferencia() }

  cleanDataReferencia(): void {
    this.disabledClienteReferenciaContable.set(false)
    this.referenciaContableStoreService.cleanDataReferencia(this.dataSender)
  }
}