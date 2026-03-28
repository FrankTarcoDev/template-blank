import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { AlertErrorService, CalcularTotales, DropdownOption, ToastService, ButtonComponent, DropdownMenuComponent, handleErrorsApi } from 'ng-components-tsi';
import { DecimalPipe, Location } from '@angular/common';
import { SesionService } from 'core-tsi';
import { constosSubEspecial, FORMULARIOS, PERMISOS, sumarValores, validaArray } from 'shared-tsi';
import { asignarFactoresLogistica } from '@shared/modulos/comercial-logistica/helper/asignar-defecto-factores';
import { actualizarCampoEnSignal, generarOpcionesMenuDetalle } from '@shared/modulos/comercial-logistica/utils/funciones';
import { GeneralEffectsService } from '@shared/modulos/comercial-logistica/data-access/general-effects.service';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { buildDetalleColumnConfig } from '@shared/modulos/comercial-logistica/helper/generate-detalle-config';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { TableDetalleComponent } from '@shared/ui/tables/table-detalle/table-detalle.component';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { initFactores } from '@shared/modulos/comercial-logistica/helper/asignar-defectos';
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model';
import { blurCantidad, blurDescuentos, calcularComercialLogistica } from '@shared/modulos/comercial-logistica/helper/calcular-actions';
import { deleteDetalleComercialLogistica } from '@shared/modulos/comercial-logistica/helper/delete-detalle';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { FactoresListLogistica, HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender';
import { datatableDetalleComercialLogistica } from '@shared/modulos/comercial-logistica/utils/datatable';
import { MontosCalcularComercialLogisticaComponent } from '@shared/modulos/comercial-logistica/features/montos-calcular-comercial-logistica/montos-calcular-comercial-logistica.component';
import { CabeceraDocumentoLogisticaComponent } from 'modulos/logistica/shared/ui/cabecera-documento-logistica/cabecera-documento-logistica.component';
import { keyLogistica, mapTipoDocumentoLogistica } from 'modulos/logistica/shared/utils/constantes';
import { DocumentoRelacion } from '@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model';
import { ImpresionesLogisticaService } from 'modulos/logistica/shared/data-access/impresiones-logistica.service';
import { generateSenderLogistica } from 'modulos/logistica/shared/helpers/generate-sender';
import { initGuiaInterna } from 'modulos/logistica/guia-interna-servicios-despacho/helper/asignar-defectos';
import { GuiaInternaServiciosDespachoService } from '../../data-access/guia-interna-servicios-despacho.service';
import { GuiaInternaServiciosDespachoManagerService } from '../../data-access/guia-interna-servicios-despacho-manager.service';
import { RegisterComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/register-comercial-logistica-service';
import { validationRegisterGuiaInternaDespacho } from '../../utils/validaciones';
import { Router } from '@angular/router';
import { MAP_KEY_GUIA_INTERNA } from '../../utils/routes-constantes';
import { DocPadreDispatcherService } from '@shared/data-access/comercial-logistica/doc-padre-dispatcher.service';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { docsSimpleSearch, dontShowAdicionar, dontShowBusquedaMasivaPrecios1, dontShowEtiquetas } from '../../utils/configuration-guia-interna';
import { docsWithAlmacenDefecto, docsWithAlmacenDestino, docsWithALmacenDestinoDocPadre, docsWithOutValidationAlmacenDestino } from 'modulos/logistica/shared/ui/cabecera-documento-logistica/utils/configuracion-logistica';
import { ConfigHerencia } from '@shared/modulos/comercial-logistica/models/config-herencia';

@Component({
  selector: 'app-register-guia-interna',
  imports: [ButtonComponent, CabeceraDocumentoLogisticaComponent, TableDetalleComponent, DropdownMenuComponent, MontosCalcularComercialLogisticaComponent],
  templateUrl: './register-guia-interna.component.html',
  animations: [fadeInOut]
})

export class RegisterGuiaInternaComponent {

  private guiaInternaService = inject(GuiaInternaServiciosDespachoService)
  private guiaInternaManagerService = inject(GuiaInternaServiciosDespachoManagerService)
  private guiaInternaEffectsService = inject(GeneralEffectsService)

  private registerLogistica = inject(RegisterComercialLogisticaService)
  private docPadreDispatcherService = inject(DocPadreDispatcherService)

  private readonly impresionesLogisticaService = inject(ImpresionesLogisticaService)
  private readonly modalArchivosService = inject(ModalsArchivosService)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)
  private readonly location = inject(Location)
  private readonly decimalPipe = inject(DecimalPipe)
  private readonly router = inject(Router)

  readonly keyDocumento: keyLogistica = MAP_KEY_GUIA_INTERNA[this.router.url] ?? keyLogistica.GUIA_INTERNA
  readonly tipoDocumento = mapTipoDocumentoLogistica[this.keyDocumento]

  numint = input<number>(null)
  isUpdate = linkedSignal(() => (this.numint() ? true : false))
  dataUpdate: DocumentosCab

  factores: FactoresListLogistica = { ...initFactores }

  tableHeader = [...datatableDetalleComercialLogistica]

  dataSender = signal<HeaderDataSender>({ ...initGuiaInterna })
  dataCalculo = signal<CalcularTotales[]>([])
  detalle = signal<DetalleDocumentosCab[]>([])
  haveDetalle = computed(() => this.detalle().length > 0)
  detalleSize = computed(() => this.detalle().length - 1)
  documentoRelacion = signal<DocumentoRelacion[]>([])
  haveRelacion = computed(() => validaArray(this.documentoRelacion()))

  deleteItems = signal<number[]>([])
  itemSelected = computed(() => this.deleteItems().length)
  cantidadSize = computed(() => sumarValores(this.detalle(), 'cantid', true))

  isReutilizar = signal<boolean>(false)
  clean = signal<boolean>(false)
  back = signal<boolean>(false)

  disabledCliente = signal<boolean>(false)
  disabledMoneda = signal<boolean>(false)

  isOpenAdicionar = signal<boolean>(false)
  enterOnArticulo = signal<boolean>(false)

  tipinv = signal<number>(null)
  codalm = signal<number>(null)

  withFiltro = signal<boolean>(true)
  altoContainer = computed(() => {
    if (this.withFiltro()) return null
    return this.docsSimpleSearch ? 335 : 461
  })

  almacenesDestino = signal<any[]>([])
  almacenesDefecto = signal<any[]>([])

  dontShowEtiquetas = !dontShowEtiquetas.includes(this.keyDocumento)
  dontShowAdicionar = !dontShowAdicionar.includes(this.keyDocumento)
  dontShowBusquedaMasivaPrecios1 = !dontShowBusquedaMasivaPrecios1.includes(this.keyDocumento)
  docsSimpleSearch = docsSimpleSearch.includes(this.keyDocumento)

  isGuiaInternaServicios = computed(() => this.keyDocumento == keyLogistica.GUIA_INTERNA_SERVICIOS)

  constructor() { this.guiaInternaEffectsService.innitEffects(this) }

  ngOnInit(): void {
    asignarFactoresLogistica(this.factores, this.sesion)
    this.getDetalle()
    this.resetCalculos()
  }

  return() {
    this.clean.set(true)
    this.location.back()
  }

  resetCalculos(res?: any) {
    if (this.docsSimpleSearch) {
      this.registerLogistica.createDataCalcularSimple(this.dataSender, this.dataCalculo, res)
    } else {
      this.registerLogistica.createDataCalcular(this.dataSender, this.dataCalculo, false, res)
    }
  }

  getDetalle(codmon?: string) { buildDetalleColumnConfig(this, FORMULARIOS.detalle_guiaInterna, codmon) }

  async openDocPadre(event: ConfigHerencia) {
    if (this.keyDocumento == keyLogistica.GUIA_INTERNA_INGRESO_CANJE || event.tipdoc == TIPO_DOCUMENTO.GUIA_INTERNA || event.tipdoc == TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION) event.codmot = null
    const updateAlmacenDefecto = docsWithALmacenDestinoDocPadre.includes(this.keyDocumento)
    const codalmDefecto = updateAlmacenDefecto && this.almacenesDefecto().some(l => l.codalm == this.dataSender().almacenDefecto) ? this.dataSender().almacenDefecto : null
    const desalmDefecto = codalmDefecto ? this.almacenesDefecto().find(l => l.codalm == codalmDefecto)?.descri ?? '' : ''
    const result = await this.modalsComercialLogisticaService.openDocumentoPadreMejorado<DetalleDocumentosCab[]>({ docref: event.tipdoc, codmon: event.codmon, codcli: event.codcli, descli: event.descli, disabledCliente: event.disabledCliente, codmot: event.codmot, updateAlmacenDefecto, codalmDefecto, desalmDefecto })
    if (!result) return
    this.handleDocPadre(result)
  }

  handleDocPadre(data: DocumentosCab | DetalleDocumentosCab[]) {
    if (Array.isArray(data)) {
      const { docFirst, relation } = this.registerLogistica.handleDocPadreDetalle(data, this.detalle, this.factores)
      this.docPadreDispatcherService.execute({
        tipdocre: relation[0].tipdocre, numint: docFirst.numint, docFirst,
        onSuccess: (res) => {
          if (relation[0].tipdocre == TIPO_DOCUMENTO.ORDEN_COMPRA) {
            this.dataUpdate = { ...res, ordCompra: `${docFirst.serie}-${docFirst.numero}`, fecOrdCompra: docFirst.femisi, isProveedor: true }
          } else {
            this.dataUpdate = res
          }
        }, onError: () => this.registerLogistica.handleErrorNumint(this.numint(), this.docPadreDispatcherService.getLabel(relation[0].tipdocre))
      })
      this.documentoRelacion.set(relation)
    } else {
      const { rest, relation } = this.registerLogistica.handleDocPadreGeneral(data, this.detalle, this.factores)
      if (relation[0].tipdocre == TIPO_DOCUMENTO.FACTURA) {
        this.dataUpdate = { ...rest, factura: `${relation[0].seriesre}-${relation[0].numdocre}`, fecFactura: relation[0].femisire }
      } else if (relation[0].tipdocre == TIPO_DOCUMENTO.GUIA_REMISION) {
        this.dataUpdate = { ...rest, gremision: `${relation[0].seriesre}-${relation[0].numdocre}`, fecGremision: relation[0].femisire }
      } else {
        this.dataUpdate = rest
      }
      this.documentoRelacion.set(relation)
    }
  }

  optionsDropdownDetalle(data: any): DropdownOption[] {
    const actions = [
      () => this.modalsComercialLogisticaService.openArticuloPorCliente(data, this.dataSender()),
      () => this.modalArchivosService.openConsultaArticulo(data.codart, data.tipinv),
      () => this.openReplicarRegistro(data)
    ]
    return generarOpcionesMenuDetalle(actions)
  }

  openReplicarRegistro(row: DetalleDocumentosCab) {
    this.modalsComercialLogisticaService.openReplicarRegistro<DocumentosCab>((result) => this.registerLogistica.handleReplicarRegistro(result, row, this.detalle))
  }

  changeInventario = (row: any, tipinv: number) => { actualizarCampoEnSignal(this.detalle, 'positi', row.positi, 'tipinv', tipinv) }

  changeAlmacen(event: { almacenDefecto: number }) { this.registerLogistica.handleAlmacenDefectoChange(this.codalm, this.almacenesDefecto, this.detalle, event) }

  onBlurArticulo = (row: any) => {
    if (this.enterOnArticulo()) return this.enterOnArticulo.set(false)
    return this.registerLogistica.handleArticuloInput({ row, dataSender: this.dataSender, detalle: this.detalle, factores: this.factores, detalleSize: this.detalleSize(), keyDocumento: this.keyDocumento, includeAll: false })
  }

  onEnterArticulo = (row: any) => {
    this.enterOnArticulo.set(true)
    this.registerLogistica.handleArticuloInput({ row, dataSender: this.dataSender, detalle: this.detalle, factores: this.factores, detalleSize: this.detalleSize(), keyDocumento: this.keyDocumento, includeAll: false })
  }

  onBlurCalcular = (row: any) => calcularComercialLogistica(this.detalle, row)

  onBlurPorDes = (row: any) => blurDescuentos(this.detalle, row, this.decimalPipe)

  updateCantidad = (row: any, calcular: boolean) => blurCantidad(this.detalle, row, calcular, this.decimalPipe, this.factores.pipeCantidad)

  changeLargo = (row: any) => { if (constosSubEspecial.includes(row.consto)) this.updateCantidad(row, true) }

  changePieza = (row: any) => {
    const esEspecial = constosSubEspecial.includes(row.consto)
    this.updateCantidad(row, esEspecial)
  }

  deleteDetalle = () => deleteDetalleComercialLogistica(this.deleteItems, this.detalle)

  openAddItem(data?: DetalleDocumentosCab) {
    this.registerLogistica.handleAddItem({ isOpenAdicionar: this.isOpenAdicionar, tipinv: this.tipinv, codalm: this.codalm, dataSender: this.dataSender, formulario: FORMULARIOS.detalle_guiaInterna, keyDocumento: this.keyDocumento, detalle: this.detalle, factores: this.factores, detalleSize: this.detalleSize(), data, disabledExtra: false, includeAll: false })
  }

  openBusquedaEtiquetas() {
    this.modalsComercialLogisticaService.openBusquedaEtiquetas(this.detalle(), (data: any[]) => this.registerLogistica.handleRegistroMasivo({ data, detalle: this.detalle, factores: this.factores, detalleSize: this.detalleSize(), disabledExtra: false }))
  }

  openBusquedaMasivaPrecios(tipo: number) {
    this.modalsComercialLogisticaService.openBusquedaMasivaPrecios(tipo, this.dataSender(), (data: any[]) => this.registerLogistica.handleRegistroMasivo({ data, detalle: this.detalle, factores: this.factores, detalleSize: this.detalleSize(), disabledExtra: false }))
  }

  validateAdd() {
    if (!this.haveRelacion()) return true
    return false
  }

  disabledAdicionar() {
    if (!this.disabledCliente()) return true
    if (this.haveRelacion() && !this.factores.modificaItemsDocPadre) return true
    return false
  }

  crearDataSend() {
    const forceAlmacenDestino = docsWithOutValidationAlmacenDestino.some(d => d.key == this.keyDocumento)
    const current = this.dataSender()
    const previewSend = {
      ...current, relacions: this.haveRelacion() ? this.documentoRelacion() : null,
      almacenDestino: forceAlmacenDestino ? current.almacenDestino :
        docsWithAlmacenDestino.includes(this.keyDocumento) && current.showAlmacenDestino && current.id != 'I' ? current.almacenDestino : null,
      almacenDefecto: docsWithAlmacenDefecto.includes(this.keyDocumento) ? current.almacenDefecto : null
    }
    const insert: DocumentosCab = generateSenderLogistica(previewSend, this.detalle(), this.sesion, true)
    return ({
      ...insert,
      numero: this.isUpdate() ? this.dataUpdate.numero ?? 0 : 0,
      numint: this.isUpdate() ? this.numint() ?? 0 : 0
    })
  }

  validations() { return validationRegisterGuiaInternaDespacho(this.dataSender(), this.toast, this.almacenesDefecto(), this.almacenesDestino(), this.keyDocumento) }

  calculate() {
    if (!this.validations()) return
    const action = this.isGuiaInternaServicios() ? this.guiaInternaManagerService.calcularGuiaInternaServicios(this.crearDataSend()) : this.guiaInternaManagerService.calcularGuiaInterna(this.crearDataSend())
    action.subscribe({
      next: (res) => { this.resetCalculos(res) },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  async save() {
    if (!this.validations()) return
    if (!(await this.registerLogistica.confirmSave(this.isUpdate, 'guía interna'))) return
    const data = this.crearDataSend()
    const action = this.isGuiaInternaServicios() ? this.guiaInternaService.saveGuiaInternaServicios(data) : this.guiaInternaService.saveGuiaInterna(data)
    action.subscribe({
      next: (res) => {
        this.registerLogistica.handleRegisterDoc(res, this.dataSender, this.isUpdate, this.factores, this.clean, {
          documento: 'la guía interna',
          imprimir: (numint) => {
            this.isGuiaInternaServicios() ? this.impresionesLogisticaService.printGuiaInternaServiciosPDF(numint) : this.impresionesLogisticaService.printGuiaInternaPDF(1, numint)
          },
          returnFn: () => this.return()
        })
        if (this.sesion.getPropiedadByKey(PERMISOS.enviarKardexGuiaInterna.key) && !this.isGuiaInternaServicios()) {
          this.guiaInternaManagerService.enviarKardexGuiaInterna(res.numint).subscribe({
            next: () => { this.toast.success('Éxito', `La guía interna N° ${res.serie}-${res.numero} fue enviada al kardex con éxito.`) },
            error: (err) => { handleErrorsApi(err, this.alertErrorService) }
          })
        }
      },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }
}