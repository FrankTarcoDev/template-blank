import { Component, computed, effect, inject, output, signal, TemplateRef, viewChild } from '@angular/core';
import { DecimalPipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonComponent, CheckBoxComponent, DobleInputComponent, InputComponent, MdGenericoComponent, TableUltimateComponent, ToastService } from 'ng-components-tsi';
import { obtenerInventarioDefault, validaArray } from 'shared-tsi';
import { AlmacenSesion, InventarioSesion, SesionService, TituloListas } from 'core-tsi';
import { ConsultaStockAlmacenesFiltro } from '../../models/consulta-stock-almacenes-filtros';
import { ConsultasModalesComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/consultas-modales-comercial-logistica.service';
import { DescargasModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/descargas-modals-comercial-logistica.service';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';

interface ArticuloConStock {
  codart: string
  descri: string
  codmon: string
  precio: number
  stock: number[]
  stocks?: string
  totstock: number
  [key: string]: any
}

@Component({
  selector: 'app-md-consulta-stock-almacenes',
  imports: [NgClass, DecimalPipe, FormsModule, MdGenericoComponent, ButtonComponent, InputComponent, DobleInputComponent, CheckBoxComponent, TableUltimateComponent],
  templateUrl: './md-consulta-stock-almacenes.component.html'
})

export class MdConsultaStockAlmacenesComponent {

  private consultasModalesComercialLogisticaService = inject(ConsultasModalesComercialLogisticaService)

  private readonly descargasModalsComercialLogisticaService = inject(DescargasModalsComercialLogisticaService)
  private readonly archivosModalService = inject(ModalsArchivosService)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  accionTemplate = viewChild<TemplateRef<any>>('accionTemplate')
  emitirCerrar = output<void>()
  emitirData = output<any>()
  addItem = signal<boolean>(false)
  forAlmacen = signal<boolean>(false)
  showTodosAlmacenes = signal<boolean>(false)

  title = signal<string>('Consulta de artículos con stock por almacenes')
  tipinv = signal<number>(obtenerInventarioDefault(this.sesion.getInventarios()))
  allAlmacenes = signal<boolean>(false)
  almacenesRestriccion = signal<number[]>([])
  isRestriccion = computed(() => validaArray(this.almacenesRestriccion()))

  dataList = signal<ArticuloConStock[]>([])
  haveData = computed(() => (this.dataList().length > 0))
  tituloListaLst: TituloListas[] = this.sesion.getTituloListas()
  inventarioList: InventarioSesion[] = this.sesion.getInventarios()
  almacenesList = signal<AlmacenSesion[]>([])
  almacenesNoFilterList = signal<AlmacenSesion[]>([])
  almacenesFilterSucursalList = signal<AlmacenSesion[]>([])
  almacenesFiltrados = signal<number[]>([])
  almacenesParaServicio = signal<string>('')

  almacenSeleccionado = signal<string>('')

  sender: ConsultaStockAlmacenesFiltro = {
    tiplis: this.tituloListaLst[0].codtit,
    tipinv: this.tipinv(),
    valida: false,
    anyStock: false,
    codigo: '',
    descri: '',
    almacenes: '',
    allAlmacenes: false
  }

  tableHeader: any[] = []
  columnasAlmacenes: any[] = []

  wlabel = 150

  constructor() {
    effect(() => {
      if (this.accionTemplate()) {
        this.actualizarEstructuraTabla()
      }
    })

    effect(() => {
      this.sender.tipinv = this.tipinv()
      this.sender.allAlmacenes = this.allAlmacenes()
      this.actualizarAlmacenes()
    })
  }

  ngOnInit() {
    if (this.forAlmacen()) {
      this.title.set('Consulta de artículos con stock por almacén')
    }
  }

  obtenerAlmacenesPorInventario(tipinv: number): AlmacenSesion[] {
    const sucursalSeleccionada = this.sesion.getSucursalSelected()
    const sucursal = this.sesion.getSucursales().find(s => s.codsuc == sucursalSeleccionada)

    const almacenesIds: number[] = sucursal?.almacenes
      ? sucursal.almacenes.split(',').map(id => Number(id.trim()))
      : []

    const almacenesActivos = this.sesion.getAlmacenes().filter(al => al.tipinv == tipinv && al.activo)

    const almacenesFiltrados: AlmacenSesion[] = almacenesIds
      .map(id => almacenesActivos.find(al => al.codalm == id))
      .filter((al): al is AlmacenSesion => al != undefined)

    this.almacenesFilterSucursalList.set(almacenesFiltrados)
    this.almacenesNoFilterList.set(almacenesActivos)

    return almacenesActivos.filter(al => al.codsuc == sucursalSeleccionada)
  }


  obtenerAlmacenesPorSucursal(almacenesList: AlmacenSesion[]): number[] {
    if ((this.addItem() || this.showTodosAlmacenes()) && this.allAlmacenes()) {
      return this.almacenesFilterSucursalList().map(al => al.codalm)
    }
    const sucursal = this.sesion.getSucursalSelected()
    const sucursalInfo = this.sesion.getSucursales().find(suc => suc.codsuc == sucursal)
    const almacenesFiltrados: number[] = []

    if (sucursalInfo?.almacenes) {
      const almacenPorSucursal = sucursalInfo.almacenes.split(',')
      for (let alm of almacenPorSucursal) {
        const codAlm = parseInt(alm, 10)
        if (almacenesList.some(almacen => almacen.codalm == codAlm)) {
          almacenesFiltrados.push(codAlm)
        }
      }
    }
    return almacenesFiltrados
  }

  generarColumnas(almacenes: number[]) {
    const todos = [
      ...this.almacenesList(),
      ...this.almacenesFilterSucursalList()
    ]

    return almacenes.map(codalm => {
      const info = todos.find(al => al.codalm == codalm)
      const caption = info?.abrevi
        ? info.abrevi.charAt(0).toUpperCase() + info.abrevi.slice(1).toLowerCase()
        : `Almacén ${codalm}`

      return {
        caption: caption,
        fieldname: `almacen_${codalm}`,
        tipo: 'decimal',
        width: 90,
        template: this.accionTemplate()
      }
    })
  }

  actualizarAlmacenes(): void {
    this.almacenesList.set(this.obtenerAlmacenesPorInventario(this.sender.tipinv))
    if (this.forAlmacen()) {
      this.manejarModoIndividual()
    } else {
      this.manejarModoMultiple()
    }
  }

  manejarModoIndividual(): void {
    const almacenes = this.almacenesList()

    if (almacenes.length == 0) {
      this.almacenSeleccionado.set('')
      this.almacenesFiltrados.set([])
      this.almacenesParaServicio.set('')
      return
    }

    if (!this.almacenSeleccionado()) {
      this.almacenSeleccionado.set(almacenes[0].codalm.toString())
    }

    const codalmNumero = parseInt(this.almacenSeleccionado(), 10)

    this.almacenesFiltrados.set([codalmNumero])
    this.almacenesParaServicio.set(codalmNumero.toString())
    this.sender.almacenes = this.almacenSeleccionado()

    this.columnasAlmacenes = this.generarColumnas([codalmNumero])
    this.actualizarEstructuraTabla()
  }

  manejarModoMultiple(): void {
    const almacenesFiltrados = this.obtenerAlmacenesPorSucursal(this.almacenesList())

    if (almacenesFiltrados.length > 0) {
      this.configurarAlmacenesMultiples(almacenesFiltrados)
    } else {
      this.mostrarAdvertenciaSinAlmacenes()
    }
  }

  configurarAlmacenesMultiples(almacenesFiltrados: number[]): void {
    this.almacenesFiltrados.set(almacenesFiltrados)
    this.almacenesParaServicio.set(almacenesFiltrados.join(','))
    this.columnasAlmacenes = this.generarColumnas(almacenesFiltrados)
    this.actualizarEstructuraTabla()
  }

  mostrarAdvertenciaSinAlmacenes(): void {
    this.almacenesFiltrados.set([])
    this.almacenesParaServicio.set('')
    this.toast.warning('Advertencia', 'No hay almacenes configurados para esta sucursal.')
  }

  actualizarColumnasAlmacenIndividual(): void {
    const codalm = parseInt(this.almacenSeleccionado(), 10)

    this.almacenesFiltrados.set([codalm])
    this.almacenesParaServicio.set(codalm.toString())
    this.sender.almacenes = this.almacenSeleccionado()

    this.columnasAlmacenes = this.generarColumnas([codalm])
    this.actualizarEstructuraTabla()
  }

  actualizarEstructuraTabla(): void {
    if (!this.accionTemplate()) return

    const columnasBase = [
      { caption: 'Detalle', fieldname: 'id_cia', width: 50, template: this.accionTemplate() },
      { caption: 'Código', fieldname: 'codart', width: 100 },
      { caption: 'Artículo', fieldname: 'descri', width: 200 },
      { caption: 'Precio', fieldname: 'precioConSimbolo', width: 100, position: 'end' }
    ]

    this.tableHeader = [
      ...columnasBase,
      ...this.columnasAlmacenes,
      ...(this.forAlmacen() ? [] : [{ caption: 'Total Stock', fieldname: 'totstock', tipo: 'decimal', width: 100 }])
    ]

    this.dataList.set([])
  }

  // validateInputs(): boolean {
  //   return this.estadoInputsService.validateAllDoubleInputs()
  // }

  findAll(): void {
    if (this.almacenesFiltrados().length == 0) {
      this.toast.warning('Advertencia', 'No existen almacenes configurados para este tipo de inventario.')
      return
    }
    this.ejecutarConsulta()
  }

  ejecutarConsulta(): void {
    // if (!this.validateInputs()) return

    const { tiplis, tipinv, valida, anyStock, codigo, descri } = this.sender
    const almacenes = this.forAlmacen() ? this.almacenSeleccionado() : this.almacenesParaServicio()

    const service$ = valida
      ? this.consultasModalesComercialLogisticaService.getArticulosWithStockByAlmacenValidado(
        1, tipinv, tiplis, almacenes, true,
        this.addItem() ? 'S' : (anyStock ? 'S' : 'N'),
        codigo, valida ? `%${descri ?? ''}%` : descri
      )
      : this.consultasModalesComercialLogisticaService.getArticulosWithStockByAlmacen(
        1, tipinv, tiplis, almacenes, true,
        this.addItem() ? 'S' : (anyStock ? 'S' : 'N'),
        codigo, valida ? `%${descri ?? ''}%` : descri
      )

    service$.subscribe({
      next: (res: any) => this.dataList.set(this.procesarArticulos(res)),
      error: () => {
        this.toast.warning('Advertencia', 'No se encontraron artículos.')
        this.dataList.set([])
      }
    })
  }

  procesarArticulos(articulos: any[]): ArticuloConStock[] {
    return articulos.map(articulo => {
      let stockArray: number[] = []

      if (typeof articulo.stock == 'string') {
        stockArray = articulo.stock.split(',').map(s => parseFloat(s) || 0)
      } else if (typeof articulo.stocks == 'string') {
        stockArray = articulo.stocks.split(',').map(s => parseFloat(s) || 0)
      }

      const totstock = stockArray.reduce((a, b) => a + b, 0)
      const articuloProcesado: ArticuloConStock = {
        ...articulo,
        stock: stockArray,
        totstock
      }
      this.almacenesFiltrados().forEach((codAlm, index) => {
        articuloProcesado[`almacen_${codAlm}`] = stockArray[index] || 0
      })

      return articuloProcesado
    })
  }

  canClick(column: any): boolean {
    const almacenId = +column.fieldname.replace('almacen_', '')
    return !this.isRestriccion() || this.almacenesRestriccion().includes(almacenId)
  }

  enviarData(row: any, column: any): void {
    const codalm = column.fieldname.replace('almacen_', '')
    this.emitirData.emit({ ...row, codalm: +codalm })
  }

  openConsultaArticulo(row: any) {
    this.archivosModalService.openConsultaArticulo(row.codart, row.tipinv)
  }

  descargarStockPorAlmacen() {
    const { tiplis, tipinv, valida, anyStock, codigo, descri } = this.sender
    const almacenes = this.forAlmacen() ? this.almacenSeleccionado() : this.almacenesParaServicio()
    this.descargasModalsComercialLogisticaService.downloadArticulosWithStockByAlmacenExcel(
      1, tipinv, tiplis, almacenes, true,
      this.addItem() ? 'S' : (anyStock ? 'S' : 'N'),
      codigo, valida ? `%${descri ?? ''}%` : descri)
  }
}