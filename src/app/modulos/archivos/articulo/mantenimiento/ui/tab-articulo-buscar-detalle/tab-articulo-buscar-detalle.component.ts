import { Component, computed, inject, input, model, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { AlertaComponent, ButtonComponent, DobleInputComponent, DropdownMenuComponent, DropdownOption, InputComponent, ListSituacionesComponent, TableAdvanceComponent, TableData, ToastService, validaFecha } from 'ng-components-tsi';
import { SesionService } from 'core-tsi';
import { SharedComercialLogisticaService } from '@shared/data-access/comercial-logistica/shared-comercial-logistica.service';
import { FORMULARIOS, PERMISOS } from 'shared-tsi';
import { RecursosService } from '@shared/data-access/recursos.service';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { ArticuloDetalleService } from '../../data-access/articulo-detalle.service';
import { PETICION_DOCUMENTO } from '../../utils/constantes';
import { ArticuloFiltro } from '../../models/articulo-filtro.model';
import { dataTableComprasArticulo, dataTableComprometido, dataTableCotizacionesVentasArticulo, dataTableDisponible, dataTablePorRecibir, dataTablePreciosProveedor } from '../../utils/datatable';

@Component({
  selector: 'app-tab-articulo-buscar-detalle',
  imports: [AlertaComponent, ButtonComponent, ListSituacionesComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent, TableAdvanceComponent, DropdownMenuComponent],
  templateUrl: './tab-articulo-buscar-detalle.component.html'
})

export class TabArticuloBuscarDetalleComponent {

  private articulosService = inject(ArticuloDetalleService)

  private readonly sharedComercialLogisticaService = inject(SharedComercialLogisticaService)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly sesion = inject(SesionService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)

  isModal = input<boolean>(false)

  wlabel = 160

  tipdoc = input<number>(null)
  sender = input<any>(null)

  sucursalesList = this.sesion.getSucursales()
  almacenesList = this.sesion.getAlmacenes()

  rxTipDoc = rxResource({
    request: this.tipdoc,
    loader: () =>
      this.tipdoc() == PETICION_DOCUMENTO.COTIZACION
        ? this.sharedComercialLogisticaService.findSituacionByTipDoc(this.tipdoc())
        : of([])
  })

  dataRequest = signal<ArticuloFiltro>({
    tipinv: null,
    codart: null,
    codalm: null,
    fdesde: this.recursos.getFechaPeriodoAnterior(),
    fhasta: this.recursos.getFechaActual(),
    codcli: '',
    codsuc: this.sesion.getSucursalSelected(),
    situac: '',
    limit: 100,
    offset: 0
  })

  dataList = signal<any[]>([])
  withFiltro = model<boolean>(false)
  haveData = computed(() => this.dataList().length > 0)

  visibleFiltersCount = computed(() => {
    const td = this.tipdoc()
    return [
      this.showFields.fecha(td),
      this.showFields.sucursal(td),
      this.showFields.almacen(td),
      this.showFields.interlocutor(td),
      this.showFields.situacion(td)
    ].filter(Boolean).length
  })

  alturaTabla = computed(() => {
    const rows = this.dataList()
    const filtros = this.visibleFiltersCount()
    const withFiltro = !this.withFiltro()
    const td = this.tipdoc()
    if (withFiltro) {
      return this.isModal()
        ? (
          filtros >= 4 ? 548 :
            filtros == 3 || filtros == 2 ? 460 :
              filtros == 1
                ? (this.showAlerta(td) ? 398 : 348)
                : 328
        )
        : (
          filtros >= 4 ? 444 :
            filtros == 3 || filtros == 2 ? 358 :
              filtros == 1
                ? (this.showAlerta(td) ? 294 : 245)
                : 204
        )
    }
    return rows && rows.length > 8 ? 688 : null
  })

  withTotalizables = (columns: any[]) =>
    columns.map(col => ({ ...col, totalizable: ['pretotsol', 'pretotdol', 'cantid'].includes(col.fieldname) }))

  tableCotizacionVentas = this.sesion.getGrilla(FORMULARIOS.modal_consulta_articulo) || dataTableCotizacionesVentasArticulo

  tableHeader = {
    [PETICION_DOCUMENTO.COTIZACION]: this.withTotalizables(this.tableCotizacionVentas),
    [PETICION_DOCUMENTO.VENTA]: this.withTotalizables(this.tableCotizacionVentas),
    [PETICION_DOCUMENTO.COMPRA]: dataTableComprasArticulo,
    [PETICION_DOCUMENTO.PRECIO_PROVEEDOR]: dataTablePreciosProveedor,
    [PETICION_DOCUMENTO.COMPROMETIDO]: dataTableComprometido,
    [PETICION_DOCUMENTO.DISPONIBLE]: dataTableDisponible,
    [PETICION_DOCUMENTO.POR_RECIBIR]: dataTablePorRecibir
  }

  peticiones = {
    [PETICION_DOCUMENTO.COTIZACION]: (data: ArticuloFiltro) => this.articulosService.findCotizacionByArticulo(data),
    [PETICION_DOCUMENTO.VENTA]: (data: ArticuloFiltro) => this.articulosService.findVentasByArticulo(data),
    [PETICION_DOCUMENTO.COMPRA]: (data: ArticuloFiltro) => this.articulosService.findComprasByArticulo(data),
    [PETICION_DOCUMENTO.PRECIO_PROVEEDOR]: (data: ArticuloFiltro) => this.articulosService.findPreciosProveedorByArticulo(data),
    [PETICION_DOCUMENTO.COMPROMETIDO]: (data: ArticuloFiltro) => this.articulosService.findComprometidoByArticulo(data),
    [PETICION_DOCUMENTO.DISPONIBLE]: (data: ArticuloFiltro) => this.articulosService.findDisponibleByArticulo(data),
    [PETICION_DOCUMENTO.POR_RECIBIR]: (data: ArticuloFiltro) => this.articulosService.findPorRecibirByArticulo(data)
  }

  showFields = {
    fecha: (tipdoc: number) => tipdoc == PETICION_DOCUMENTO.COTIZACION || tipdoc == PETICION_DOCUMENTO.VENTA,
    sucursal: (tipdoc: number) => [PETICION_DOCUMENTO.COTIZACION, PETICION_DOCUMENTO.VENTA, PETICION_DOCUMENTO.COMPRA].includes(tipdoc),
    almacen: (tipdoc: number) => [PETICION_DOCUMENTO.COMPROMETIDO, PETICION_DOCUMENTO.DISPONIBLE, PETICION_DOCUMENTO.POR_RECIBIR].includes(tipdoc),
    interlocutor: (tipdoc: number) => tipdoc == PETICION_DOCUMENTO.COTIZACION || tipdoc == PETICION_DOCUMENTO.VENTA,
    situacion: (tipdoc: number) => tipdoc == PETICION_DOCUMENTO.COTIZACION
  }

  opcionesDropdown(row: any): DropdownOption[] {
    const options: DropdownOption[] = []
    if ([PETICION_DOCUMENTO.COTIZACION, PETICION_DOCUMENTO.VENTA, PETICION_DOCUMENTO.COMPRA].includes(this.tipdoc())) {
      options.push({
        icon: 'agregar',
        text: 'Detalle documento',
        action: () => this.modalsComercialLogisticaService.openDetalleDocumento(row.numint)
      })
      options.push({
        icon: 'trazabilidad',
        text: 'Trazabilidad',
        action: () => this.modalsComercialLogisticaService.openTrazabilidad(row.numint)
      })
    }
    else if ([PETICION_DOCUMENTO.COMPROMETIDO, PETICION_DOCUMENTO.POR_RECIBIR].includes(this.tipdoc())) {
      options.push({
        icon: 'trazabilidad',
        text: 'Trazabilidad',
        action: () => this.modalsComercialLogisticaService.openTrazabilidad(row.numint)
      })
    }
    return options
  }

  showAlerta(tipdoc: number) {
    return [PETICION_DOCUMENTO.COTIZACION, PETICION_DOCUMENTO.VENTA, PETICION_DOCUMENTO.COMPRA].includes(tipdoc)
  }

  showDropdown(tipdoc: number) {
    return [PETICION_DOCUMENTO.PRECIO_PROVEEDOR, PETICION_DOCUMENTO.DISPONIBLE].includes(tipdoc)
  }

  visiblesFilters = computed(() => {
    const td = this.tipdoc()
    const campos = [
      this.showFields.fecha(td),
      this.showFields.sucursal(td),
      this.showFields.almacen(td),
      this.showFields.interlocutor(td),
      this.showFields.situacion(td)
    ]
    return campos.filter(Boolean).length > 2
  })

  ngOnInit(): void {
    if (this.sender()) {
      this.sucursalesList = this.sesion.getAlmacenes().filter(m => m.tipinv == this.sender().tipinv)
      this.dataRequest.set({ ...this.dataRequest(), tipinv: this.sender().tipinv, codart: this.sender().codart, codalm: this.almacenesList[0].codalm })
    }
    const isVisualiza = this.sesion.getPropiedadByKey(PERMISOS.visualizaCostos.key)
    const filtrarCostos = (tabla: TableData[], camposCostos: string[]) => !isVisualiza ? tabla : tabla.filter(col => !camposCostos.includes(col.fieldname))

    this.tableHeader[PETICION_DOCUMENTO.COMPRA] = filtrarCostos(dataTableComprasArticulo, ['tcos01', 'tcos02', 'costot01', 'costot02'])
    this.tableHeader[PETICION_DOCUMENTO.POR_RECIBIR] = filtrarCostos(dataTablePorRecibir, ['preunisol', 'preunidol', 'pretotsol', 'pretotdol'])
    this.tableHeader[PETICION_DOCUMENTO.PRECIO_PROVEEDOR] = filtrarCostos(dataTablePreciosProveedor, ['precio', 'desc01', 'desc02', 'desc03', 'desc04'])
  }

  validations() {
    const { fdesde, fhasta } = this.dataRequest()
    if (!validaFecha(this.toast, fdesde, fhasta)) return false
    return true
  }

  findAll() {
    if (!this.validations()) return
    const request = this.dataRequest()
    const handler = this.peticiones[this.tipdoc()]
    handler(request).subscribe({
      next: (res: any) => {
        this.withFiltro.set(false)
        this.dataList.set(res)
      },
      error: () => {
        this.withFiltro.set(true)
        this.dataList.set([])
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
      }
    })
  }
}