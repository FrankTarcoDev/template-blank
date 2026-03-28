import { Component, computed, inject, signal } from '@angular/core';
import { ButtonComponent, DropdownMenuComponent, DetalleCreditoComponent, MontosCalcularComponent, AlertErrorService, ToastService, AlertConfirmationService, DetalleCredito, CalcularTotales, DropdownOption, handleErrorsApi } from "ng-components-tsi";
import { GuiaRemisionService } from '@comercial/guia-remision/data-access/guia-remision.service';
import { GuiaRemisionManagerService } from '@comercial/guia-remision/data-access/guia-remision-manager.service';
import { GeneralEffectsService } from '@shared/modulos/comercial-logistica/data-access/general-effects.service';
import { ImpresionesComercialService } from '@comercial/shared/data-access/impresiones-comercial.service';
import { ModalsCxcService } from '@cuentas-cobrar/planilla-shared/data-access/modals-cxc.service';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { SesionService } from 'core-tsi';
import { DecimalPipe, Location } from '@angular/common';
import { keyComercial, mapTipoDocumentoComercial } from '@comercial/shared/utils/constantes';
import { constosSubEspecial, FORMULARIOS, insertarArrayEnPenultimo, insertarEnPenultimo, sumarValores, validaArray } from 'shared-tsi';
import { actualizarCampoEnSignal, formatearCamposDecimales, generarOpcionesMenuDetalle, reiniciarIndices, syncTipinvMock } from '@shared/modulos/comercial-logistica/utils/funciones';
import { buildDetalleColumnConfig } from '@shared/modulos/comercial-logistica/helper/generate-detalle-config';
import { addItemModalResult } from '@shared/modals/comercial-logistica/helper/result-add-item';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { generateSenderComercial } from '@comercial/shared/helpers/generate-sender';
import { procesarDataDesdeDocPadre } from '@shared/modulos/comercial-logistica/utils/genera-doc-relacion';
import { initGuiaRemision } from '@comercial/guia-remision/helper/asignar-defectos';
import { asignarFactoresComercial } from '@shared/modulos/comercial-logistica/helper/asignar-defecto-factores';
import { initFactores } from '@shared/modulos/comercial-logistica/helper/asignar-defectos';
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { DocumentoRelacion } from '@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model';
import { FactoresListComercial, HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender';
import { generarDataCalcular } from '@shared/modulos/comercial-logistica/helper/genera-data-calcular';
import { blurCantidad, blurDescuentos, calcularComercialLogistica } from '@shared/modulos/comercial-logistica/helper/calcular-actions';
import { deleteDetalleComercialLogistica } from '@shared/modulos/comercial-logistica/helper/delete-detalle';
import { generarItemDetalleOfInput, generarItemDetalleOfModal } from '@shared/modulos/comercial-logistica/helper/genera-item-modal';
import { datatableDetalleComercialLogistica } from '@shared/modulos/comercial-logistica/utils/datatable';
import { validationRegisterGuiaRemision } from '@comercial/guia-remision/utils/validaciones';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { TableDetalleComponent } from '@shared/ui/tables/table-detalle/table-detalle.component';
import { SunatService } from '@shared/modulos/comercial-logistica/data-access/sunat.service';
import { CabeceraDocumentoComercialComponent } from '@comercial/shared/ui/cabecera-documento-comercial/cabecera-documento-comercial.component';
import { ArticuloService } from '@archivos/articulo/mantenimiento/data-access/articulo.service';

@Component({
  selector: 'app-register-guia-remision-extemporaneo',
  imports: [ButtonComponent, CabeceraDocumentoComercialComponent, TableDetalleComponent, DropdownMenuComponent, DetalleCreditoComponent, MontosCalcularComponent],
  templateUrl: './register-guia-remision-extemporaneo.component.html',
  animations: [fadeInOut]
})

export class RegisterGuiaRemisionExtemporaneoComponent {

  private guiaRemisionService = inject(GuiaRemisionService)
  private guiaRemisionManagerService = inject(GuiaRemisionManagerService)
  private guiaRemisionEffectsService = inject(GeneralEffectsService)

  private articuloService = inject(ArticuloService)

  private sunatService = inject(SunatService)

  private readonly impresionesComercialService = inject(ImpresionesComercialService)
  private readonly modalService = inject(NgbModal)
  private readonly modalArchivosService = inject(ModalsArchivosService)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly modalCxcService = inject(ModalsCxcService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)
  private readonly location = inject(Location)
  private readonly decimalPipe = inject(DecimalPipe)

  readonly keyDocumento: keyComercial = keyComercial.GUIA_REMISION_EXTEMPORANEO
  readonly tipoDocumento = mapTipoDocumentoComercial[this.keyDocumento]

  isUpdate = signal<boolean>(false)
  dataUpdate: DocumentosCab

  inventarioList = this.sesion.getInventarios()
  factores: FactoresListComercial = { ...initFactores }

  tableHeader = [...datatableDetalleComercialLogistica]

  dataSender = signal<HeaderDataSender>({ ...initGuiaRemision })
  dataSaldoCliente = signal<DetalleCredito>({})
  dataCalculo = signal<CalcularTotales[]>([])
  detalle = signal<DetalleDocumentosCab[]>([])
  detalleSize = computed(() => this.detalle().length - 1)
  documentoRelacion = signal<DocumentoRelacion[]>([])
  haveRelacion = computed(() => validaArray(this.documentoRelacion()))

  deleteItems = signal<number[]>([])
  itemSelected = computed(() => this.deleteItems().length)
  cantidadSize = computed(() => sumarValores(this.detalle(), 'cantid', true))

  isReutilizar = signal<boolean>(false)
  clean = signal<boolean>(false)

  disabledCliente = signal<boolean>(false)
  disabledMoneda = signal<boolean>(false)
  firstDetalle: boolean = true

  isOpenAdicionar = signal<boolean>(false)
  enterOnArticulo = signal<boolean>(false)

  tipinv = signal<number>(null)
  back = signal<boolean>(false)

  constructor() { this.guiaRemisionEffectsService.innitEffects(this) }

  ngOnInit(): void {
    asignarFactoresComercial(this.factores, this.sesion)
    this.getDetalle()
    this.crearDataCalcular()
    const sucursal = this.sesion.getSucursales().find(suc => suc.codsuc == this.sesion.getSucursalSelected())
    if (!sucursal) return
    this.dataSender.update(data => ({
      ...data,
      codPuntoPartida: sucursal.codsuc,
      ubigeoPuntoPartida: sucursal.ubigeo,
      direccionPuntoPartida: sucursal.direcc,
      codigoPuntoPartida: sucursal.codsuc
    }))
  }

  return() {
    this.clean.set(true)
    this.location.back()
  }

  openDocPadre(event: { tipdoc: number; codmon: string, codcli: string; descli: string; disabledCliente: boolean }) {
    this.modalsComercialLogisticaService.openDocumentoPadre<DocumentosCab>(event.tipdoc, event.codmon, event.codcli, event.descli, event.disabledCliente, (result) => this.handleDocPadre(result))
  }

  handleDocPadre(data: DocumentosCab) {
    const { result, relation } = procesarDataDesdeDocPadre(data, this.detalle, this.decimalPipe, this.factores)
    const { ordenCompra, ...rest } = result
    this.dataUpdate = rest
    this.documentoRelacion.set(relation)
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
    this.modalsComercialLogisticaService.openReplicarRegistro<DocumentosCab>((result) => this.handleReplicarRegistro(result, row))
  }

  handleReplicarRegistro(cantid: any, row: DetalleDocumentosCab) {
    const index = this.detalle().findIndex(data => data.positi == row.positi)
    const clones: DetalleDocumentosCab[] = Array.from({ length: Number(cantid) }, () => ({ ...row }))
    this.detalle.update(data => {
      data.splice(index + 1, 0, ...clones)
      return data.map((item, i) => ({ ...item, positi: i + 1 }))
    })
  }

  openEstadoCuentaCliente() {
    this.modalCxcService.openEstadoCuentaCliente(this.dataSender().codcli, this.dataSender().razonc, true)
  }

  getDetalle(codmon?: string) {
    buildDetalleColumnConfig(this, FORMULARIOS.detalle_guiaRemision, codmon)
  }

  changeInventario = (row: any, tipinv: number) => {
    actualizarCampoEnSignal(this.detalle, 'positi', row.positi, 'tipinv', tipinv)
  }

  onBlurArticulo = (row: any) => {
    if (this.enterOnArticulo()) {
      this.enterOnArticulo.set(false)
      return
    }
    this.getArticuloInput(row)
  }

  onEnterArticulo = (row: any) => {
    this.enterOnArticulo.set(true)
    this.getArticuloInput(row)
  }

  onBlurCalcular = (row: any) => calcularComercialLogistica(this.detalle, row)

  onBlurPorDes = (row: any) => blurDescuentos(this.detalle, row, this.decimalPipe)

  updateCantidad = (row: any, calcular: boolean) => blurCantidad(this.detalle, row, calcular, this.decimalPipe, this.factores.pipeCantidad)

  changeLargo = (row: any) => {
    if (constosSubEspecial.includes(row.consto)) this.updateCantidad(row, true)
  }

  changePieza = (row: any) => {
    const esEspecial = constosSubEspecial.includes(row.consto)
    this.updateCantidad(row, esEspecial)
  }

  deleteDetalle = () => deleteDetalleComercialLogistica(this.deleteItems, this.detalle)

  getArticuloInput(row: DetalleDocumentosCab) {
    const { codmon, femisi, tipcam, incigv, codtit } = this.dataSender()
    this.articuloService.findArticuloByCodigoForItem(row.tipinv, row.codart, row.codalm, codmon, femisi, Number(tipcam), incigv, codtit).subscribe({
      next: (res) => {
        this.toast.success('Éxito', 'Se agregó el articulo al detalle.')
        const newInsert = this.handleArticuloInput(res, row)
        this.detalle.update((olddata) => {
          let newData = insertarEnPenultimo(olddata, newInsert)
          newData = formatearCamposDecimales(newData, this.decimalPipe, this.factores.pipeCantidad, this.factores.pipePrecio)
          reiniciarIndices(newData)
          newData.forEach(item => { if (item.positi == newData.length) item.codart = '' })
          return newData
        })
      },
      error: () => { this.toast.error('Error', 'No se encontró el articulo.') }
    })
  }

  handleArticuloInput(res: any, row: any) {
    return generarItemDetalleOfInput(res, row, this.decimalPipe, this.factores.pipeCantidad, this.factores.pipePrecio, this.detalleSize(), this.keyDocumento)
  }

  openAddItem(data?: DetalleDocumentosCab) {
    addItemModalResult(this.modalService, this.isOpenAdicionar,
      (ref) => {
        if (this.tipinv()) {
          ref.changeInventario.set(true)
          ref.sender.tipinv = this.tipinv()
        }
        ref.sender.codtit = this.dataSender().codtit
        ref.sender.femisi = this.dataSender().femisi
        ref.sender.tipcam = this.dataSender().tipcam
        ref.sender.incigv = this.dataSender().incigv
        ref.sender.codmon = this.dataSender().codmon
        ref.idForm = FORMULARIOS.detalle_guiaRemision
        ref.keyDocumento = this.keyDocumento
        ref.enableGlosaExtendida = true
      },
      (data, close) => {
        if (data.positi) {
          this.detalle.update(after => after.map(item => item.positi == data.positi ? this.handleRegisterItem(data) : item))
          close()
          return
        }
        this.detalle.update((olddata) => {
          const result = this.handleRegisterItem(data)
          let newData = insertarEnPenultimo(olddata, result)
          newData = formatearCamposDecimales(newData, this.decimalPipe, this.factores.pipeCantidad, this.factores.pipePrecio)
          reiniciarIndices(newData)
          newData = syncTipinvMock(newData, data.tipinv)
          return newData
        })
        this.tipinv.set(data.tipinv)
      },
      data
    )
  }

  handleRegisterItem(data: any) {
    return generarItemDetalleOfModal(data, this.decimalPipe, this.factores.pipeCantidad, this.factores.pipePrecio, this.detalleSize())
  }

  openBusquedaMasivaPrecios(tipo: number) {
    this.modalsComercialLogisticaService.openBusquedaMasivaPrecios(tipo, this.dataSender(), (data: any[]) => this.handleRegistroMasivo(data))
  }

  openBusquedaEtiquetas() {
    this.modalsComercialLogisticaService.openBusquedaEtiquetas(this.detalle(), (data: any[]) => this.handleRegistroMasivo(data))
  }

  handleRegistroMasivo(data: any[]) {
    const process = data.map((item) => this.handleRegisterItem(item))
    this.detalle.update((olddata) => {
      let newData = insertarArrayEnPenultimo(olddata, process)
      newData = formatearCamposDecimales(newData, this.decimalPipe, this.factores.pipeCantidad, this.factores.pipePrecio)
      reiniciarIndices(newData)
      return newData
    })
  }

  validateAdd() {
    const { permiteAdicionaDetalle } = this.dataSender()
    if (permiteAdicionaDetalle) return true
    if (!this.haveRelacion()) return true
    return false
  }

  disabledAdicionar() {
    const { permiteAdicionaDetalle } = this.dataSender()
    if (!this.disabledCliente()) return true
    if (this.haveRelacion() && !this.factores.modificaItemsDocPadre) return true
    if (this.haveRelacion() && this.factores.modificaItemsDocPadre && !permiteAdicionaDetalle) return true
    return false
  }

  crearDataSend() {
    this.dataSender.update(data => ({ ...data, situac: 'F' }))
    const insert: DocumentosCab = generateSenderComercial(this.dataSender(), this.detalle(), this.sesion)
    return ({
      ...insert,
      documentorelacion: this.haveRelacion() ? this.documentoRelacion() : null
    })
  }

  crearDataCalcular = (data?: any) => {
    const { generaPercepcion, codperce, codmon, tipcam } = this.dataSender()
    const calculoData = generarDataCalcular(codmon, Number(tipcam), data, generaPercepcion, codperce, false)
    this.dataCalculo.set(calculoData)
  }

  validations() {
    return validationRegisterGuiaRemision(this.dataSender(), this.toast, true)
  }

  calculate() {
    if (!this.validations()) return
    this.guiaRemisionManagerService.calcular(this.crearDataSend()).subscribe({
      next: (res) => this.crearDataCalcular(res),
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  async confirmSave() {
    return await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de guardar la guía de remisión?`,
      showTextarea: false
    })
  }

  async save() {
    if (!this.validations()) return
    if (!(await this.confirmSave())) return
    const data = this.crearDataSend()
    this.guiaRemisionService.save(data).subscribe({
      next: (res) => this.handleRegistro(res),
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  async confirmSendSunat(msg: string) {
    return await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `${msg}
          <b>Al enviar la GRE no se incluirá la referencia del comprobante de venta si no ha sido emitido.</b>
          ¿Enviar a SUNAT?`,
      showTextarea: false
    })
  }

  async handleRegistro(res: any) {
    const { serie, numero, numint } = res
    const msg = `Se guardó la guía de remisión Nro. ${serie} - ${numero} Nro. Interno ${numint}.`
    if (serie.charAt(0).toLowerCase() == 't') {
      const confirm = await this.confirmSendSunat(msg)
      if (confirm) {
        this.enviarSunat(numint)
      }
    } else {
      this.toast.success('Éxito', msg)
    }
    if (this.factores.impresionAuto) {
      this.impresionesComercialService.printGuiaRemisionPDF(numint, false)
    }
    this.return()
  }

  enviarSunat(numint: number) {
    this.sunatService.sendSunat(102, numint).subscribe({
      next: (res) => {
        if (res != null && res.responseCode == "0") {
          this.toast.success('Éxito', res.responseDescription)
        } else {
          this.alertErrorService.mostrarModalError(res.responseDescription + ' ' + res.responseCode)
        }
      }, error: (err) => { handleErrorsApi(err.error.message, this.alertErrorService) }
    })
  }
}