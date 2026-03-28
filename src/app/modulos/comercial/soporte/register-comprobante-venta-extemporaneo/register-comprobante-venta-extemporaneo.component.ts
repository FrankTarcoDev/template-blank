import { DecimalPipe, Location } from '@angular/common';
import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { asignarFactoresComercial } from '@shared/modulos/comercial-logistica/helper/asignar-defecto-factores';
import { buildDetalleColumnConfig } from '@shared/modulos/comercial-logistica/helper/generate-detalle-config';

import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { addItemModalResult } from '@shared/modals/comercial-logistica/helper/result-add-item';
import { ImpresionesComercialService } from '@comercial/shared/data-access/impresiones-comercial.service';
import { keyComercial, mapTipoDocumentoComercial } from '@comercial/shared/utils/constantes';
import { actualizarCampoEnSignal, formatearCamposDecimales, generarOpcionesMenuDetalle, reiniciarIndices } from '@shared/modulos/comercial-logistica/utils/funciones';
import { mockItems } from '@shared/modulos/comercial-logistica/utils/mock-data';
import { ModalsCxcService } from '@cuentas-cobrar/planilla-shared/data-access/modals-cxc.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { AlertConfirmationService, AlertErrorService, CalcularTotales, DetalleCredito, DropdownOption, handleErrorsApi, ToastService, ButtonComponent, DetalleCreditoComponent, DropdownMenuComponent, AlertService, Recursos } from 'ng-components-tsi';
import { constosSubEspecial, FORMULARIOS, getFirstItem, getValueOfList, insertarArrayEnPenultimo, insertarEnPenultimo, sumarValores, validaArray, validarVacioAndNull } from 'shared-tsi';

import { fadeInOut } from '@directive/animaciones/fade-animation';
import { procesarDataDesdeDocPadre } from '@shared/modulos/comercial-logistica/utils/genera-doc-relacion';
import { initFactores } from '@shared/modulos/comercial-logistica/helper/asignar-defectos';
import { initCotizacionOrdenPedido } from '@comercial/shared/helpers/cotizacion-orden-pedido/asignar-defectos';
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model';
import { TableDetalleComponent } from '@shared/ui/tables/table-detalle/table-detalle.component';
import { Anticipo, DocumentoRelacion } from '@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { FactoresListComercial, HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender';
import { cleanDataCalcular, generarDataCalcular } from '@shared/modulos/comercial-logistica/helper/genera-data-calcular';
import { blurCantidad, blurDescuentos, calcularComercialLogistica } from '@shared/modulos/comercial-logistica/helper/calcular-actions';
import { deleteDetalleComercialLogistica } from '@shared/modulos/comercial-logistica/helper/delete-detalle';
import { generarItemDetalleOfInput, generarItemDetalleOfModal } from '@shared/modulos/comercial-logistica/helper/genera-item-modal';
import { datatableDetalleComercialLogistica } from '@shared/modulos/comercial-logistica/utils/datatable';
import { MontosCalcularComercialLogisticaComponent } from '@shared/modulos/comercial-logistica/features/montos-calcular-comercial-logistica/montos-calcular-comercial-logistica.component';
import { VentaFacturaEffectsService } from '@comercial/ventas-factura-guia/data-access/venta-factura-effects.service';
import { VentasFacturaGuiaService } from '@comercial/ventas-factura-guia/data-access/ventas-factura-guia.service';
import { generarItemDetalleOfAnticipo, generarItemOfAnticipoGenerado } from '@shared/utils/general/genera-item-anticipo';
import { VentasFacturaGuiaReportService } from '@comercial/ventas-factura-guia/data-access/ventas-factura-guia-report.service';
import { CabeceraDocumentoComercialComponent } from '@comercial/shared/ui/cabecera-documento-comercial/cabecera-documento-comercial.component';
import { validationRegisterVentasFacturaGuia } from '@comercial/ventas-factura-guia/utils/validaciones';
import { generateSenderComercial } from '@comercial/shared/helpers/generate-sender';
import { SunatService } from '@shared/modulos/comercial-logistica/data-access/sunat.service';
import { environment } from '@environment/environment';
import { baseDataCalcularComprobanteVenta } from '@comercial/ventas-factura-guia/utils/constantes';
import { MdBuscarAnticiposComponent } from '@shared/modals/comercial-logistica/features/md-buscar-anticipos/md-buscar-anticipos.component';
import { ArticuloService } from '@archivos/articulo/mantenimiento/data-access/articulo.service';


@Component({
  selector: 'app-register-comprobante-venta-extemporaneo',
  imports: [ButtonComponent, CabeceraDocumentoComercialComponent, TableDetalleComponent, DropdownMenuComponent, DetalleCreditoComponent, MontosCalcularComercialLogisticaComponent],
  templateUrl: './register-comprobante-venta-extemporaneo.component.html',
  styleUrl: './register-comprobante-venta-extemporaneo.component.scss',
  animations: [fadeInOut]
})
export class RegisterComprobanteVentaExtemporaneoComponent {
  private ventaFacturaEffectsService = inject(VentaFacturaEffectsService)
  private ventasFacturaGuiaService = inject(VentasFacturaGuiaService)

  private articuloService = inject(ArticuloService)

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
  private readonly alertService = inject(AlertService)
  private readonly sunatService = inject(SunatService)

  readonly keyDocumento: keyComercial = keyComercial.COMPROBANTE_VENTAS_EXTEMPORANEO
  tipoDocumento = signal<number>(mapTipoDocumentoComercial[this.keyDocumento])

  dataUpdate: DocumentosCab

  inventarioList = this.sesion.getInventarios()
  factores: FactoresListComercial = { ...initFactores }

  tableHeader = [...datatableDetalleComercialLogistica]

  dataSender = signal<HeaderDataSender>({ ...initCotizacionOrdenPedido })
  dataSaldoCliente = signal<DetalleCredito>({})
  dataCalculo = signal<CalcularTotales[]>([])
  detalle = signal<DetalleDocumentosCab[]>([])
  documentoRelacion = signal<DocumentoRelacion[]>([])
  haveRelacion = linkedSignal(() => validaArray(this.documentoRelacion()))

  simbolo = computed(() => this.dataSender().simbolo)
  detalleSize = computed(() => this.detalle().length - 1)

  deleteItems = signal<number[]>([])
  itemSelected = computed(() => this.deleteItems().length)
  cantidadSize = computed(() => sumarValores(this.detalle(), 'cantid', true))

  clean = signal<boolean>(false)

  disabledCliente = signal<boolean>(false)
  disabledMoneda = signal<boolean>(false)
  firstDetalle = signal<boolean>(true)

  isOpenAdicionar = signal<boolean>(false)
  enterOnArticulo = signal<boolean>(false)

  tipinv = signal<number>(null)

  aCuenta = signal<number>(0)
  detalleAnticipos: Anticipo[] = []
  generaAnticipo = signal<boolean>(false)

  importeTotal = computed(() => {
    const calculo = this.dataCalculo().find(item => item.title == 'Importe total')
    return calculo ? calculo.value : 0
  })
  anticipoGenerado: boolean = false;
  recursos = signal<Recursos>({})
  back = signal<boolean>(false)

  constructor() {
    this.ventaFacturaEffectsService.innitEffects(this)
  }

  ngOnInit(): void {
    asignarFactoresComercial(this.factores, this.sesion)
    this.getDetalle()
    this._crearDataCalcular()
  }


  return() {
    this.location.back()
  }


  openDocPadre(event: { tipdoc: number; codmon: string, codcli: string; descli: string; disabledCliente: boolean; isHrPedido?: boolean, isDocOrigen?: boolean }) {
    this.modalsComercialLogisticaService.openDocumentoPadre<DocumentosCab>(event.isDocOrigen ? 999 : event.tipdoc, event.codmon, event.codcli, event.descli, event.disabledCliente, (result) => this.handleDocPadre(result, event.isHrPedido ?? false, event.isDocOrigen ?? false, event.tipdoc), event.isDocOrigen ?? false, this.dataSender().codmot)
  }
  private _asignarComprobanteOrigen(rest: any, tipdoc: number) {
    if (tipdoc === 103 && rest.comprobanteOrigen) {
      return {
        tipdoc: rest.comprobanteOrigen.tipdoc,
        series: rest.comprobanteOrigen.series,
        numdoc: rest.comprobanteOrigen.numdoc,
        femisi: rest.comprobanteOrigen.femisi,
        tipcam: Number(rest.comprobanteOrigen.tipcam),
        porigv: Number(rest.comprobanteOrigen.porigv),
        numintref: rest.comprobanteOrigen.numint
      };
    }
    return {
      tipdoc: rest.tipdoc,
      series: rest.serie,
      numdoc: rest.numero,
      femisi: rest.femisi,
      tipcam: Number(rest.tipcam),
      porigv: Number(rest.porigv),
      numintref: rest.numint
    };
  }

  handleDocPadre(data: DocumentosCab, isHrPedido: boolean, isDocOrigen: boolean, tipdoc: number) {
    if (isHrPedido) {
      const { ordenCompra, ...rest } = data
      this.dataUpdate = rest;
      this.haveRelacion.set(true);
      this.detalle.set([...mockItems]);
      return;
    }
    const { result, relation } = procesarDataDesdeDocPadre(data, this.detalle, this.decimalPipe, this.factores)
    const { ordenCompra, ...rest } = result
    this.dataUpdate = rest
    if (isDocOrigen || tipdoc === 103) {
      this.dataUpdate.comprobanteOrigen = this._asignarComprobanteOrigen(rest, tipdoc);
    }
    this.documentoRelacion.set(relation)
  }

  optionsDropdownDetalle(data: any): DropdownOption[] {
    const acciones = [
      () => this.modalsComercialLogisticaService.openArticuloPorCliente(data, this.dataSender()),
      () => this.modalArchivosService.openConsultaArticulo(data.codart, data.tipinv),
      () => this.openReplicarRegistro(data)
    ]
    return generarOpcionesMenuDetalle(acciones)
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
    buildDetalleColumnConfig(this, FORMULARIOS.detalle_comprobanteVenta, codmon)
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

  deleteDetalle = () => {
    deleteDetalleComercialLogistica(this.deleteItems, this.detalle)
    this.cleanDataCalcular()
  }

  getArticuloInput(row: DetalleDocumentosCab) {
    const { codmon, femisi, tipcam, incigv } = this.dataSender()
    this.articuloService.findArticuloByCodigoForItem(row.tipinv, row.codart, row.codalm, codmon, femisi, Number(tipcam), incigv, 1).subscribe({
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
        ref.idForm = FORMULARIOS.detalle_comprobanteVenta
        ref.keyDocumento = this.keyDocumento
        ref.enableGlosaExtendida = true
        ref.lenGlosa = 500
        ref.tipdoc = this.dataSender().tipdoc
        ref.detalle = this.detalle()
      },
      (data, close, ref) => {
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
          return newData
        })
        this.tipinv.set(data.tipinv)
        this.cleanDataCalcular()
        ref.detalle = this.detalle()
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
    if (this.generaAnticipo()) return true;
    return false
  }

  crearDataSend() {
    this.dataSender.update(data => (
      {
        ...data,
        relacions: this.haveRelacion() ? this.documentoRelacion() : null,
        situac: 'F',
        comisi: this.obtenerComsion(),
        ...((data.tipdoc == 1 || data.tipdoc == 3) && { anticipos: this.detalleAnticipos }),
        ...(data.tipdoc == 1 && { acuenta: this.aCuenta() })
      }));
    this.detalle.update(data => data.map(item => ({ ...item, proyec: this.dataSender().proyec })));
    const insert: DocumentosCab = generateSenderComercial(this.dataSender(), this.detalle(), this.sesion, false, this.generaAnticipo());
    return ({
      ...insert,
      numint: 0
    })
  }

  private _crearDataCalcular = (data?: any) => {
    const { generaPercepcion, codperce, codmon, tipcam, recargoConsumo } = this.dataSender()
    const calculoData = generarDataCalcular(codmon, Number(tipcam), data, generaPercepcion, codperce, false, recargoConsumo, baseDataCalcularComprobanteVenta)
    this.dataCalculo.set(calculoData)
  }

  validations() {
    return validationRegisterVentasFacturaGuia(this.dataSender(), this.factores, this.toast, this.detalleSize(), true);
  }

  calculate() {
    if (!this.validations()) return
    this.ventasFacturaGuiaService.calcular(this.crearDataSend(), this.dataSender().tipdoc).subscribe({
      next: (res) => {
        if (this.dataSender().tipdoc == 7 || this.dataSender().tipdoc == 8) {
          this._crearDataCalcular(res);
          return;
        }
        if (res.status == 1) {
          const data = res.object;
          this._crearDataCalcular(data)
        } else {
          this.alertErrorService.mostrarModalError(res.message);
        }
      },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }
  imprimirVistaPrevia() {
    if (!this.validations()) return
    const { tipdoc } = this.dataSender();
     this.impresionesComercialService.printVistaPreviaPDF(this.crearDataSend(), tipdoc, this.recursos(), (data) => this._crearDataCalcular(data))
  }

  async confirmSave() {
    return await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de generar el comprobante de venta?`,
      showTextarea: false
    })
  }

  async confirmSendSunat(msg: string) {
    return await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `${msg}
          ¿Enviar a SUNAT?`,
      showTextarea: false
    })
  }

  async save() {
    if (!this.validations()) return
    if (!(await this.confirmSave())) return
    const data = this.crearDataSend()
    const { tipdoc } = this.dataSender();
    const action = this.ventasFacturaGuiaService.guardarComprobante(data, tipdoc)
    action.subscribe({
      next: (res) => this.handleRegistro(res),
      error: (err) => {
        if (tipdoc == 3 && typeof err.error === 'string' && err.error.startsWith('1.1')) {
          const [codigo, mensaje] = err.error.trim().split(/\s*-\s*/)
          let mensajeFinal = mensaje.replace("LÍNEA DE CRÉDITO", "<br>LÍNEA DE CRÉDITO")
          mensajeFinal = mensajeFinal.replace(/([A-ZÑÁÉÍÓÚÜ][A-ZÑÁÉÍÓÚÜ\s]+:\s*)/g, "<br>$1")
          mensajeFinal = `${codigo} - ${mensajeFinal}`.replace(/<br><br>/g, "<br>")
          this.alertErrorService.mostrarModalError(mensajeFinal)
        } else {
          handleErrorsApi(err, this.alertErrorService)
        }
      }
    })
  }

  async handleRegistro(res: any) {
    const { serie, numero, numint } = res
    const { tipdoc } = this.dataSender();

    const documento = {
      1: 'Factura',
      3: 'Boleta',
      7: 'Nota de Crédito',
      8: 'Nota de Débito'
    }
    const msg = `Se guardó la ${documento[tipdoc]} Nro. ${serie} - ${numero} Nro. Interno ${numint}`

    const confirm = await this.confirmSendSunat(msg);
    if (confirm) {
      this.enviarSunat(numint, tipdoc);
    }

    if (this.factores.impresionDirectaCompVenta) {
      if (tipdoc == 1 || tipdoc == 3) {
        this.impresionesComercialService.printVentasFacturaGuiaPDF(3, numint, this.sesion.getCia(), tipdoc);
      } else {
        this.impresionesComercialService.printVentasFacturaGuiaPDFv2(tipdoc, this.sesion.getCia(), tipdoc);
      }
    }
    this.clean.set(true)
  }
  enviarSunat(numint: number, tipdoc: number) {
    this.sunatService.sendSunat(tipdoc, numint).subscribe({
      next: (res) => {
        if (res != null && res.responseCode == "0") {
          this.toast.success('Éxito', res.responseDescription)
        } else {
          this.alertErrorService.mostrarModalError(res.responseDescription + ' ' + res.responseCode)
        }
      }, error: (err) => { handleErrorsApi(err.error.message, this.alertErrorService) }
    })
  }

  generarItemAnticipo() {
    this.articuloService.findAnticiposByMoneda(this.dataSender().codmon).subscribe({
      next: (res) => {
        const almacen = getFirstItem(this.sesion.getAlmacenes())
        const codalm = almacen ? almacen.codalm : null
        const item = generarItemOfAnticipoGenerado(res, this.decimalPipe, this.factores.pipeCantidad, this.factores.pipePrecio, this.detalleSize(), codalm)
        this.detalle.set([item])
      },
      error: (err) => {
        this.alertService.showErrorAlert(err.error)
      }
    })
  }
  openAnticipos() {
    const anticipoNumintArray = (this.detalleAnticipos ?? []).map(item => item.numint)
    const _modalRef = this.modalService.open(MdBuscarAnticiposComponent, { size: 'lg' })
    _modalRef.componentInstance.codcli = this.dataSender().codcli
    _modalRef.componentInstance.incigv = this.dataSender().incigv ? 'S' : 'N'
    _modalRef.componentInstance.numintrefs = anticipoNumintArray
    _modalRef.result.then((result) => {
      if (!validaArray(result)) {
        this.alertService.showErrorAlert('Se esperaba una lista, pero no se recibio nada')
        return
      }
      this.detalleAnticipos = result
      this.aCuenta.update(last => last + sumarValores(result, 'importe', false))
      this.detalleAnticiposApi()
    }, (() => { }))
  }

  detalleAnticiposApi() {
    const data = this.crearDataSend()
    this.ventasFacturaGuiaService.getAnticipos(data, this.dataSender().tipdoc).subscribe({
      next: (res) => {
        if (validaArray(res)) {
          this.haveRelacion.set(true)
          const dataAnticipo = res.map(item => generarItemDetalleOfAnticipo(item, this.decimalPipe, this.factores.pipeCantidad, this.factores.pipePrecio, this.detalleSize()))
          this.detalle.update((olddata) => {
            let newData = insertarArrayEnPenultimo(olddata, dataAnticipo, true)
            newData = formatearCamposDecimales(newData, this.decimalPipe, this.factores.pipeCantidad, this.factores.pipePrecio)
            reiniciarIndices(newData)
            return newData
          })
        }
      },
      error: (err) => {
        this.alertService.showErrorAlert(err.error)
      }
    })
  }
  onRedondeoChange(newRedondeo: number) {
    this.dataSender.update(data => ({ ...data, prevenRedondeo: newRedondeo }))
    this.calculate()
  }

  cleanDataCalcular() {
    this.dataCalculo.update(data => cleanDataCalcular(data).filter(item => item.key && item.key != 'monrac'));
  }
  private obtenerComsion(): number {
    const vendedor = getValueOfList(this.recursos().vendedores ?? [], this.dataSender().codven, 'codven');
    return vendedor ? Number(vendedor.comisi) : 0;
  }
  openGuiaDespacho() {
    const { codmon, codcli, descli, codmot } = this.dataSender();
    this.modalsComercialLogisticaService.openDocumentoPadre<DocumentosCab>(117, codmon, codcli, descli, this.disabledCliente(), (result) => this._handleGuiaDespacho(result), false, codmot)
  }
  private _handleGuiaDespacho(data: DocumentosCab) {
    const { result, relation } = procesarDataDesdeDocPadre(data, this.detalle, this.decimalPipe, this.factores)
    this.dataUpdate = result
    this.documentoRelacion.set(relation)
  }
}
