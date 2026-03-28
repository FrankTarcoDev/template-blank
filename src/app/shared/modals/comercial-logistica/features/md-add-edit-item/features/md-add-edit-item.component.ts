import { DecimalPipe } from '@angular/common';
import { Component, inject, linkedSignal, output, signal } from '@angular/core';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { AlertErrorService, ButtonComponent, configModal, DobleInputComponent, HeaderComponent, InputComponent, ToastService } from 'ng-components-tsi';
import { ArticuloDataSender } from '@shared/modals/comercial-logistica/models/datasender';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AlmacenSesion, SesionService } from 'core-tsi';
import { cleanNumber, constosEspeciales, constosSubEspecial, formatNumber, FORMULARIOS, obtenerInventarioDefault, PERMISOS, TEXTOS, validarVacioAndNull } from 'shared-tsi';
import { keyComercial } from '@comercial/shared/utils/constantes';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { MdConsultaStockAlmacenesComponent } from '../../md-consulta-stock-almacenes/md-consulta-stock-almacenes.component';
import { initAgregarArticulo, initErroresInput, initViewInputs } from '@shared/modals/comercial-logistica/helper/init-add-item';
import { asignarFactoresAddItemComercial } from '@shared/modals/comercial-logistica/helper/def-add-item';
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model';
import { CamposVisiblesComercial, EtiquetaArticulo } from '@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model';
import { FactoresListComercial } from '@shared/modulos/comercial-logistica/models/datasender';
import { GLOSA_COTIZACION, GLOSA_FACTURACION, GLOSA_ORDEN_PEDIDO, keyDocumento } from '@shared/modulos/comercial-logistica/utils/constantes';
import { DONT_VALIDATE_PRECIO, VALIDATE_TIPCAM } from '../utils/constantes';
import { ArticuloService } from '@archivos/articulo/mantenimiento/data-access/articulo.service';
import { ArticuloDetalleService } from '@archivos/articulo/mantenimiento/data-access/articulo-detalle.service';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';

@Component({
  selector: 'app-md-add-edit-item',
  imports: [HeaderComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent, ButtonComponent],
  templateUrl: './md-add-edit-item.component.html',
  providers: [DecimalPipe]
})

export class MdAddEditItemComponent {

  private articuloService = inject(ArticuloService)

  private readonly sesion = inject(SesionService)
  private readonly archivosModalService = inject(ModalsArchivosService)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly articuloDetalleService = inject(ArticuloDetalleService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly decimalPipe = inject(DecimalPipe)
  private readonly modalService = inject(NgbModal)

  private toast = inject(ToastService)

  dataEdit: DetalleDocumentosCab

  emitirData = output<any>()
  emitirCerrar = output<void>()

  sender: ArticuloDataSender = { ...initAgregarArticulo }
  changeInventario = signal<boolean>(false)
  changeAlmacen = signal<boolean>(false)

  inventarioList = this.sesion.getInventarios()
  almacenesList = signal<AlmacenSesion[]>([])
  unidadesList = this.sesion.getUnidadesMedida()
  calidadList = signal<any[]>([])
  colorList = signal<any[]>([])

  disabledCalidad = linkedSignal(() => this.calidadList().length == 0)
  disabledColor = linkedSignal(() => this.colorList().length == 0)

  enableGlosaExtendida: boolean = false
  enableCalidadColorForce: boolean = false
  isMaterial: boolean = false
  isKanban: boolean = false
  lenGlosa: number = 3000
  glosaAyuda: string = ''

  erroresInput = initErroresInput

  idForm: string = FORMULARIOS.detalle_cotizacion
  keyDocumento: keyDocumento

  validaFactorCostoTipCamb: keyDocumento[] = [...VALIDATE_TIPCAM]
  viewInputs: Record<CamposVisiblesComercial, boolean> = structuredClone(initViewInputs)
  disabledPrecio = signal<boolean>(false)
  disabledCantidad = signal<boolean>(false)
  disabledLargoPrecio = linkedSignal(() => !this.disabledCantidad())
  factores: FactoresListComercial = {
    cantidad: 2,
    precio: 2
  }
  almacenesRestriccion: number[] = []

  tipdoc: number
  dontValidatePrecio: keyDocumento[] = [...DONT_VALIDATE_PRECIO]
  detalle: DetalleDocumentosCab[]
  clase52TipoTraslado: string

  showHerencia = linkedSignal(() => {
    const { refnumint, refnumite } = this.sender
    return !!refnumint && !!refnumite
  })

  ngOnInit(): void {
    this.getFormulario()
    asignarFactoresAddItemComercial(this.factores, this.sesion)
    this.procesarAlmacenes()
    this.glosaAyuda = this.lenGlosa != 3000 ? TEXTOS.lenGlosa : ''
    if (this.dataEdit) {
      this.procesarDataEditar(this.dataEdit)
    } else {
      if (!this.changeInventario()) {
        this.sender.tipinv = obtenerInventarioDefault(this.inventarioList)
      }
      this.sender.isMaterial = this.isMaterial
    }

    const almacenFilter = this.almacenesRestriccion.length > 0
      ? this.sesion.getAlmacenes().filter(al => al.tipinv == this.sender.tipinv && this.almacenesRestriccion.includes(al.codalm))
      : this.sesion.getAlmacenes().filter(al => al.tipinv == this.sender.tipinv)
    this.almacenesList.set(almacenFilter)

    if (!this.dataEdit) {
      const defecto = this.sesion.getAlmacenDefecto()
      const encontrar = this.almacenesList().find(item => item.codalm == defecto)
      if (!this.changeAlmacen()) {
        if (encontrar) {
          this.sender.codalm = encontrar.codalm
        } else if (this.almacenesList().length > 0) {
          this.sender.codalm = this.almacenesList()[0].codalm
        } else {
          this.sender.codalm = null
        }
      }
      this.sender.coduni = 'UND'
    }
  }

  procesarAlmacenes() {
    const almacenesPropiedad = this.sesion.getPropiedadByKey(PERMISOS.permiteModificarAlmacen.key)
    if (!almacenesPropiedad) {
      this.almacenesRestriccion = [];
      return;
    }
    const array = almacenesPropiedad
      .split(',')
      .map(a => Number(a.trim()))
      .filter(n => !isNaN(n));
    this.almacenesRestriccion = array;
  }

  getFormulario() {
    const form = this.sesion.getGrilla(this.idForm)
    form?.forEach(campo => {
      const { fieldname, visible } = campo
      if (fieldname in this.viewInputs) {
        this.viewInputs[fieldname as CamposVisiblesComercial] = visible
      }
    })
  }

  procesarDataEditar(dataEdit: DetalleDocumentosCab) {
    this.sender.tipinv = dataEdit.tipinv
    this.sender.codalm = dataEdit.codalm
    this.sender.codart = dataEdit.codart
    this.sender.disabledArt = dataEdit.codart ? true : false
    this.sender.desart = dataEdit.desart
    this.sender.etiqueta = dataEdit.etiqueta
    this.sender.disabledEtiqueta = dataEdit.etiqueta ? true : false
    this.sender.chasis = dataEdit.chasis?.toString()
    this.sender.motor = dataEdit.motor?.toString()
    this.sender.stock = dataEdit.stock
    this.sender.largo = dataEdit.largo
    this.sender.piezas = dataEdit.piezas
    this.sender.canti = dataEdit.cantid
    this.sender.coduni = dataEdit.undmed
    this.sender.preven = dataEdit.preuni
    this.sender.descu1 = dataEdit.pordes1
    this.sender.descu2 = dataEdit.pordes2
    this.sender.descu3 = dataEdit.pordes3
    this.sender.descu4 = dataEdit.pordes4
    this.sender.mondescue = dataEdit.mondescue
    this.sender.costo = dataEdit.costo
    this.sender.tipcamart = cleanNumber(dataEdit.tipcam)
    this.sender.consto = dataEdit.consto
    this.sender.positi = dataEdit.positi
    this.sender.modpre = dataEdit.modpre
    this.sender.glosa = dataEdit.glosa ?? dataEdit.observ
    this.sender.glossext = dataEdit.glossext
    this.sender.refnumint = dataEdit.refnumint
    this.sender.refnumite = dataEdit.refnumite
    this.disabledPrecio.set((dataEdit.modpre ?? 'S') !== 'S')
  }

  generarTitle = () => {
    const cuerpo = this.isMaterial ? 'material' : 'ítem'
    if (this.showHerencia()) return `Modificar ${cuerpo} heredado`
    return this.dataEdit ? `Modificar ${cuerpo}` : `Nuevo ${cuerpo}`
  }

  manejarDataArticulo(data: any) {
    this.sender.stock = data.stock ? this.decimalPipe.transform(data.stock, '1.2-2') : '0.00'
    this.sender.coduni = data.coduni ? data.coduni : 'UND'
    this.sender.glosa = GLOSA_ORDEN_PEDIDO.includes(this.keyDocumento) ? data.glosaOrdpedidoDefecto ?? '' :
      GLOSA_COTIZACION.includes(this.keyDocumento) ? data.glosaCotizacionDefecto ?? '' :
        GLOSA_FACTURACION.includes(this.keyDocumento) ? data.glosaFacturacionDefecto ?? '' : ''
    this.sender.consto = data.consto
    this.manejarPrecioArticulo(data)
    this.sender.largo = formatNumber(this.decimalPipe, 1)
    this.sender.piezas = formatNumber(this.decimalPipe, 1)
    this.disabledCantidad.set(constosEspeciales.includes(data.consto ?? 1))
    this.calidadList.set(data.codigosadd01 ?? [])
    this.colorList.set(data.codigosadd02 ?? [])
  }

  manejarPrecioArticulo(data: any) {
    const dataprecio = data.precio
    if (dataprecio) {
      this.sender.preven = this.decimalPipe.transform(dataprecio.precio ?? 0, this.factores.pipePrecio)
      this.sender.descu1 = dataprecio.desc01 ? this.decimalPipe.transform(dataprecio.desc01, '1.2-2') : '0.00'
      this.sender.descu2 = dataprecio.desc02 ? this.decimalPipe.transform(dataprecio.desc02, '1.2-2') : '0.00'
      this.sender.descu3 = dataprecio.desc03 ? this.decimalPipe.transform(dataprecio.desc03, '1.2-2') : '0.00'
      this.sender.modpre = dataprecio.modpre ?? 'S'
      this.sender.desmax = dataprecio.desmax ?? 0
      this.sender.precioBase = dataprecio.precio ?? 0
      this.disabledPrecio.set((dataprecio.modpre ?? 'S') !== 'S')
    }
  }

  limpiar(event: boolean) {
    if (!event) {
      const cantiFormat = this.decimalPipe.transform(1, this.factores.pipeCantidad)
      const precioFormat = this.decimalPipe.transform(0, this.factores.pipePrecio)
      this.sender = {
        ...this.sender, codart: '', desart: '', disabledArt: false, stock: '0.00', canti: cantiFormat, preven: precioFormat,
        descu1: '0.00', descu2: '0.00', descu3: '0.00', mondescue: '0.00', mondescueitem: '0.00', costo: '0.00', glosa: '', desmax: 0, precioBase: 0, disabledEtiqueta: false
      }
      this.disabledPrecio.set(false)
      this.limpiarEtiqueta(false)
    }
  }

  changeLargo = () => {
    if (constosSubEspecial.includes(this.sender.consto)) {
      this.sender.canti = formatNumber(this.decimalPipe, this.calcularLargoPieza(), this.factores.pipeCantidad)
    }
  }

  changePieza = () => {
    if (constosSubEspecial.includes(this.sender.consto)) {
      this.sender.canti = formatNumber(this.decimalPipe, this.calcularLargoPieza(), this.factores.pipeCantidad)
      return
    }
    const piezaFormat = cleanNumber(this.sender.piezas)
    this.sender.canti = formatNumber(this.decimalPipe, piezaFormat, this.factores.pipeCantidad)
  }

  calcularLargoPieza = () => {
    const largoFormat = cleanNumber(this.sender.largo)
    const piezaFormat = cleanNumber(this.sender.piezas)
    return largoFormat * piezaFormat
  }

  manejarDataEtiqueta(data: EtiquetaArticulo) {
    this.sender.etiqueta = data.ETIQUETA
    this.sender.fvenci = data.FVENCI
    this.sender.ancho = data.ANCHO
    this.sender.lote = data.LOTE
    this.sender.acabado = data.ACABADO
    this.sender.nrocarrete = data.NROCARRETE
    this.sender.chasis = data.CHASIS
    this.sender.motor = data.MOTOR
    this.sender.opnumdoc = data.OPNUMDOC
  }

  limpiarEtiqueta(event: boolean) {
    if (!event) {
      this.sender = { ...this.sender, etiqueta: '', fvenci: '', ancho: null, lote: '', acabado: '', nrocarrete: '', chasis: '', motor: '', opnumdoc: '' }
    }
  }
  private _validarPrecioMinimo(): boolean {

    if (
      this.keyDocumento == keyComercial.COMPROBANTE_VENTAS &&
      this.tipdoc != 7 &&
      this.sender.precioBase
    ) {

      const { desmax, precioBase, codmon, preven } = this.sender;
      const descuento = Number((precioBase * (desmax / 100)).toFixed(this.factores.precio));
      const precioMinimo = Number((precioBase - descuento).toFixed(this.factores.precio));
      const precioIngresado = cleanNumber(preven);
      if (precioIngresado < precioMinimo) {
        this.toast.warning(
          'Advertencia',
          `El precio ingresado (${codmon} ${this.decimalPipe.transform(precioIngresado, this.factores.pipePrecio)}) es inferior al precio mínimo permitido (${codmon} ${this.decimalPipe.transform(precioMinimo, this.factores.pipePrecio)})`
        );
        return true;
      }
    }
    return false;
  }

  emitirArticulo() {
    if (this.validaciones()) return;
    if (this._validarPrecioMinimo()) return;
    this.sender.positi = this.dataEdit ? this.dataEdit.positi : null;
    if (!this.isKanban) {
      const message = this.dataEdit ? 'Se modificó el articulo correctamente.' : 'Se agregó el articulo al detalle.'
      this.toast.success('Éxito', message)
    }
    this.emitirData.emit(this.sender)
    this.limpiar(false)
  }

  openConsultaStockAlmacen() {
    const _modalRef = this.modalService.open(MdConsultaStockAlmacenesComponent, configModal())
    _modalRef.componentInstance.addItem.set(true)
    _modalRef.componentInstance.sender.tiplis = this.sender.codtit
    _modalRef.componentInstance.tipinv.set(this.sender.tipinv)
    _modalRef.componentInstance.almacenesRestriccion.set(this.almacenesRestriccion)
    _modalRef.componentInstance.emitirData.subscribe((data: any) => {
      this.sender.codart = data.codart
      this.sender.desart = data.desart
      this.sender.codalm = data.codalm
      this.getDataArticulo(data)
      this.sender.disabledArt = true
      _modalRef.close()
    })
    _modalRef.componentInstance.emitirCerrar.subscribe(() => {
      _modalRef.close()
    })
  }

  openDataStockAlmacen() {
    if (!this.sender.disabledArt) {
      this.toast.warning('Advertencia', 'Debe seleccionar un artículo para consultar su stock.')
      return
    }
    this.modalsComercialLogisticaService.mostrarStockPorArticulo(this.sender.tipinv, this.sender.codart, this.sender.desart)
  }

  getDataArticulo(data: any) {
    this.articuloService.findArticuloByCodigoForItem(data.tipinv, data.codart, this.sender.codalm, this.sender.codmon, this.sender.femisi, this.sender.tipcam, this.sender.incigv, this.sender.codtit).subscribe({
      next: (res) => {
        this.manejarDataArticulo(res)
      }
    })
  }

  validaGlosaExtendida = () => {
    return this.enableGlosaExtendida && this.factores.glosaExtendida
  }

  validaciones(): boolean {
    this.erroresInput.articulo = false
    this.erroresInput.cantidad = false
    this.erroresInput.precio = false
    this.erroresInput.almacen = false

    if (!this.isMaterial && !this.isKanban) {
      if (!validarVacioAndNull(this.sender.codalm)) {
        this.erroresInput.almacen = true
        return true
      }
    }
    if (!this.sender.disabledArt) {
      this.erroresInput.articulo = true
      return true
    }
    if (!this.isKanban) {
      if (this.sender.canti == null || cleanNumber(this.sender.canti) == 0) {
        this.erroresInput.cantidad = true
        return true
      }
    }
    if (!this.isMaterial && !this.isKanban) {
      if (this.dontValidatePrecio.includes(this.keyDocumento) || this.tipdoc == 7) return false
      if (this.keyDocumento == keyComercial.GUIA_REMISION && this.clase52TipoTraslado == '01') {
        this.erroresInput.precio = true
        return true
      }
      if (this.sender.preven == null || cleanNumber(this.sender.preven) == 0) {
        this.erroresInput.precio = true
        return true
      }
    }
    return false
  }

  muestraCostoTipoCambio = () => {
    if (this.isMaterial) return false

    const documentoValido =
      this.validaFactorCostoTipCamb.includes(this.keyDocumento)

    if (!documentoValido) return false
    if (!this.factores.validaCostoTCambio) return false

    return true
  }

  muestraIndividual = (key: string) => {
    if (this.isMaterial) return false
    const inLista = this.validaFactorCostoTipCamb.includes(this.keyDocumento);
    if (inLista && !this.factores.validaCostoTCambio) return false;
    if (inLista && this.factores.validaCostoTCambio) return true;
    return !!this.viewInputs[key];
  }

  openConsultaArticulo() {
    const { tipinv, codart } = this.sender
    if (!validarVacioAndNull(tipinv)) {
      this.toast.error('Error', 'Debe seleccionar un tipo de inventario')
      return
    }
    if (!validarVacioAndNull(codart)) {
      this.toast.error('Error', 'Debe seleccionar un articulo')
      return
    }
    this.archivosModalService.openConsultaArticulo(codart, tipinv)
  }

  getGlosa() {
    const { tipinv, codart } = this.sender
    this.articuloDetalleService.findGlosa(tipinv, codart, 1).subscribe({
      next: (res: any) => this.sender.glosa = res.observ,
      error: () => this.alertErrorService.mostrarModalError("No se encontro ninguna glosa configurada")
    })
  }

  deleteGlosa = () => this.sender.glosa = ''
}