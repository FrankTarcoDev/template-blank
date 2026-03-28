import { DecimalPipe } from '@angular/common';
import { Component, computed, effect, inject, OnInit, signal, TemplateRef, viewChild } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AnimatedCheckboxDirective, ButtonComponent, DobleInputComponent, handleEmptyResult, InputComponent, MdGenericoComponent, TableDetalleComponent, TableUltimateComponent, ToastService } from 'ng-components-tsi';
import { datatableDetalleListaPrecios } from '../utils/datatable';
import { AlmacenSesion, InventarioSesion, SesionService, TituloListas } from 'core-tsi';
import { applyHandlers, cleanNumber, FACTORES, obtenerInventarioDefault, sumarValores } from 'shared-tsi';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { ConsultasModalesComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/consultas-modales-comercial-logistica.service';
import { ArticuloDataSender } from '@shared/modals/comercial-logistica/models/datasender';
import { ConsultaStockAlmacenesFiltro } from '@shared/modals/comercial-logistica/models/consulta-stock-almacenes-filtros';
import { generarColumnas } from '../../../utils/funciones';
import { FormsModule } from '@angular/forms';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';

@Component({
  selector: 'app-md-busqueda-masiva-lista-precios',
  imports: [FormsModule, MdGenericoComponent, ButtonComponent, DobleInputComponent, TableUltimateComponent, InputComponent, TableDetalleComponent, DecimalPipe, AnimatedCheckboxDirective],
  templateUrl: './md-busqueda-masiva-lista-precios.component.html',
})

export class MdBusquedaMasivaListaPreciosComponent implements OnInit {

  private modalService = inject(NgbActiveModal)
  private readonly sesion = inject(SesionService)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly consultasModalesComercialLogisticaService = inject(ConsultasModalesComercialLogisticaService)
  private readonly modalsArchivosService = inject(ModalsArchivosService)
  private readonly toast = inject(ToastService)

  accionTemplate = viewChild<TemplateRef<any>>('accionTemplate')
  dataTable = computed(() => {
    if (this.accionTemplate()) {
      return this.generarCabecera();
    }
    return [];
  });
  dataTableDetalle = datatableDetalleListaPrecios
  tituloListaLst = signal<TituloListas[]>(this.sesion.getTituloListas())
  inventarioList = signal<InventarioSesion[]>(this.sesion.getInventarios())
  almacenesList = signal<AlmacenSesion[]>([])
  tipoTitle = {
    1: 'Búsqueda masiva de artículos en lista de precios',
    2: 'Búsqueda combinada'
  }

  tipo: number = 1;

  data = signal<any[]>([])
  dataDetalle = signal<ArticuloDataSender[]>([])

  sender: ConsultaStockAlmacenesFiltro = {
    tiplis: 1,
    tipinv: 2,
    valida: false,
    codalm: null
  }

  contador = computed(() => this.dataDetalle().length)
  importeTotal = computed(() => sumarValores(this.dataDetalle(), 'total'))

  factorDescuento: number = 0
  
  generarCabecera() {
    const stockCaption = this.sender.desalm?.trim() || 'Stock'
    const header1 = [
      { caption: '', fieldname: 'selected', width: 50, template: this.accionTemplate() },
      { caption: '', fieldname: 'id_cia', width: 50, template: this.accionTemplate() },
      { caption: '', fieldname: 'image', width: 50, template: this.accionTemplate() },
      { caption: 'Código', fieldname: 'codart' },
      { caption: 'Artículo', fieldname: 'descri' },
      { caption: 'Precio', fieldname: 'precio', tipo: 'decimal' },
      { caption: 'Precio total', fieldname: 'precio', tipo: 'decimal' },
      { caption: stockCaption, fieldname: 'stock', tipo: 'decimal' }
    ]
    const header2 = [
      { caption: '', fieldname: 'selected', width: 50, template: this.accionTemplate() },
      { caption: '', fieldname: 'id_cia', width: 50, template: this.accionTemplate() },
      { caption: '', fieldname: 'info', width: 50, template: this.accionTemplate() },
      { caption: '', fieldname: 'image', width: 50, template: this.accionTemplate() },
      { caption: 'Cód. Fabricante', fieldname: 'proart' },
      { caption: 'Código', fieldname: 'codart' },
      { caption: 'Artículo', fieldname: 'descri' },
      { caption: 'Precio', fieldname: 'precio', tipo: 'decimal' },
      { caption: 'Aplicacion/Comentario', fieldname: 'wglosa' },
      { caption: 'Cod. OEM', fieldname: 'codoem' }
    ]
    return this.tipo == 1
      ? generarColumnas(header1, stockCaption, this.factorDescuento)
      : generarColumnas(header2, stockCaption, this.factorDescuento)
  }

  updateDetalle() {
    const stockCaption = this.sender.desalm?.trim() || 'Stock'
    this.dataTableDetalle = generarColumnas(datatableDetalleListaPrecios, stockCaption, this.factorDescuento, 'preven', true)
  }

  ngOnInit(): void {
    this.agregarFunciones()
    this.sender.tipinv = obtenerInventarioDefault(this.inventarioList())
    this.almacenesList.set(this.sesion.getAlmacenes().filter(al => al.tipinv == this.sender.tipinv))
    this.sender.codalm = this.sesion.getAlmacenDefecto()
    const desalmDefecto = this.almacenesList().find(al => al.codalm == this.sender.codalm)
    this.sender.desalm = desalmDefecto?.descri ?? ''
    this.factorDescuento = this.sesion.getFactorByKey(FACTORES.cantidadDeDescuentoEnComercial.key) || 0
    this.updateDetalle()
  }

  agregarFunciones() {
    const handler: Record<string, Partial<any>> = {
      canti: { blur: this.onBlurTotal },
      preven: { blur: this.onBlurTotal },
      descu1: { blur: this.onBlurTotal },
      descu2: { blur: this.onBlurTotal },
      descu3: { blur: this.onBlurTotal },
      descu4: { blur: this.onBlurTotal },
    }
    applyHandlers(this.dataTableDetalle, handler)
  }

  getData() {
    const tipo = 1
    const tipinv = this.sender.tipinv
    const codtit = this.sender.tiplis
    const codart = this.sender.codigo
    const descri = this.sender.valida ? '%' + (this.sender.descri ?? '') + '%' : this.sender.descri
    const almacenes = this.sender.codalm?.toString() ?? ''
    const { codprov, incigvcab, codmon, tipcamcab, femisi } = this.sender

    const fechApi = this.tipo == 1 ? this.consultasModalesComercialLogisticaService.getArticulosPorClases(tipo, tipinv, codtit, almacenes, true, codart, descri, femisi, tipcamcab, codmon, incigvcab)
      : this.consultasModalesComercialLogisticaService.getArticulosWithStockByAlmacen(tipo, tipinv, codtit, almacenes, true, 'S', codart, descri, femisi, tipcamcab, codmon, incigvcab, codprov)

    fechApi.subscribe({
      next: (res) => {
        this.data.set(res)
        this.data().forEach(row => row._selected = false)
      },
      error: () => handleEmptyResult(this.data, null, this.toast)
    })
  }

  createRow(data: any, event: Event) {
    const inputElement = event.target as HTMLInputElement
    if (inputElement.checked) {
      const size = this.dataDetalle().length
      const { tipinv, codart, desart, coduni, stock, consto, precio, desc01, desc02, desc03, desc04, codalm, largo, piezas } = data
      const totalCalculado = this.calcularTotal(1, precio, desc01, desc02, desc03, desc04)
      const item: ArticuloDataSender = {
        positi: size + 1,
        tipinv: tipinv,
        codart: codart,
        desart: desart,
        codalm,
        coduni: coduni,
        canti: 1,
        largo: largo,
        piezas: piezas,
        preven: precio,
        descu1: desc01,
        descu2: desc02,
        descu3: desc03,
        descu4: desc04,
        stock: stock,
        consto: consto,
        total: totalCalculado
      }
      this.dataDetalle.update(list => [...list, item])
    }
  }

  onBlurTotal = (row: any) => {
    this.dataDetalle.update((olddata) => olddata.map(element => element.positi == row.positi ? {
      ...element, total: this.calcularTotal(
        element.canti,
        element.preven,
        element.descu1,
        element.descu2,
        element.descu3,
        element.descu4
      )
    } : element))
  }

  calcularTotal(
    cantidad: number | string,
    preuni: number | string,
    pordes1: number | string,
    pordes2: number | string,
    pordes3: number | string,
    pordes4: number | string
  ) {
    let valorTotal = cleanNumber(cantidad) * cleanNumber(preuni)
    valorTotal *= ((100 - cleanNumber(pordes1)) / 100)
    valorTotal *= ((100 - cleanNumber(pordes2)) / 100)
    valorTotal *= ((100 - cleanNumber(pordes3)) / 100)
    valorTotal *= ((100 - cleanNumber(pordes4)) / 100)
    return valorTotal
  }

  enviarData() {
    this.modalService.close(this.dataDetalle())
  }

  cerrarModal() {
    this.modalService.dismiss()
  }

  deleteItem(row: ArticuloDataSender) {
    this.dataDetalle.update(list => list.filter(item => item.positi != row.positi))
  }

  openStockMasivo(row: any) {
    this.modalsComercialLogisticaService.mostrarStockPorArticulo(row.tipinv, row.codart, row.descri)
  }

  openImagenes(row: any) {
    // this.modalsComercialService.mostrarImagenesPorArticulo(row.tipinv, row.codart, row.descri)
  }

  openConsultaArticulo(row: any) {
    this.modalsArchivosService.openConsultaArticulo(row.codart, row.tipinv)
  }
}
