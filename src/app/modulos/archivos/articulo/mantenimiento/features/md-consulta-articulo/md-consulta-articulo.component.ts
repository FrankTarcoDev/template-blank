import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, effect, HostListener, inject, input, linkedSignal, signal } from '@angular/core';
import { dropdownAnimationV2 } from '@directive/animaciones/fade-animation';
import { MdDocumentosAdjuntosComponent } from '@shared/modals/general/features/md-documentos-adjuntos/md-documentos-adjuntos.component';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { CheckBoxComponent, DobleInputComponent, handleResource, InputComponent, MdGenericoComponent, NavTabsComponent, TabItemComponent, TableAdvanceComponent, ToastService, validaPeriodo } from 'ng-components-tsi';
import { of } from 'rxjs';
import { InventarioSesion } from 'core-tsi';
import { MANTENIMIENTO, validaArray } from 'shared-tsi';
import { getFirstItem } from '@shared/utils/general/validaciones';
import { RecursosService } from '@shared/data-access/recursos.service';
import { TabArticuloTableComponent } from '../../ui/tab-articulo-table/tab-articulo-table.component';
import { TabArticuloImagenComponent } from '../../ui/tab-articulo-imagen/tab-articulo-imagen.component';
import { TabArticuloDetraccionGlosaComponent } from '../../ui/tab-articulo-detraccion-glosa/tab-articulo-detraccion-glosa.component';
import { TabArticuloBuscarDetalleComponent } from '../../ui/tab-articulo-buscar-detalle/tab-articulo-buscar-detalle.component';
import { ArticuloService } from '../../data-access/articulo.service';
import { ArticuloDetalleService } from '../../data-access/articulo-detalle.service';
import { ArticuloConsultResponse, RESET_SENDER } from '../../models/articulo-consult-response.model';
import { ArticuloRecursosResponse } from '../../models/articulo-recursos-response.model';
import { dataTableCostoPromedio } from '../../utils/datatable';
import { DETALLE_ARTICULO, PETICION_DOCUMENTO } from '../../utils/constantes';
import { FORM_INFO_MANTENIMIENTO_ARTICULO } from '../../utils/configuracion';
import { tabsValidos } from '../../utils/accesos';

@Component({
  selector: 'app-md-consulta-articulo',
  imports: [MdGenericoComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent, CheckBoxComponent,
    TableAdvanceComponent, NavTabsComponent, TabItemComponent, NgTemplateOutlet, TabArticuloTableComponent,
    TabArticuloImagenComponent, TabArticuloDetraccionGlosaComponent, TabArticuloBuscarDetalleComponent, MdDocumentosAdjuntosComponent],
  templateUrl: './md-consulta-articulo.component.html',
  animations: [dropdownAnimationV2]
})

export class MdConsultaArticuloComponent {

  private articuloService = inject(ArticuloService)
  private articuloDetalleService = inject(ArticuloDetalleService)

  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)

  isModal = input<boolean>(true)
  isDefecto = input<boolean>(false)
  isDefectoSingal = signal<boolean>(false)
  isDefectoSingalFinal = computed(() => this.isModal() ? this.isDefectoSingal() : this.isDefecto())

  title = computed(() => {
    const { tipinv, codart, descri } = this.sender()
    return `Consulta de artículo${codart && descri
        ? ` "Inventario : ${tipinv ? tipinv + '  |  ' : ''}${codart} - ${descri}"`
        : ''
      }`
  })

  padding = 'pb-2'
  wlabel = 200

  sender = signal<ArticuloConsultResponse>({
    tipinv: null,
    codart: '',
    simpleSearch: true
  })
  codart = computed(() => this.sender().codart)

  showContent = signal<boolean>(false)

  rxRecursos = handleResource(() => this.articuloDetalleService.findAllRecursos())
  recursosObj = computed(() => this.rxRecursos.value() ?? {} as ArticuloRecursosResponse)

  inventariosList = computed(() => this.recursosObj()?.inventarios ?? [])
  haveInventarios = computed(() => this.inventariosList().length > 0)

  unidadesList = computed(() => this.recursosObj()?.unidades ?? [])
  controlStockList = computed(() => this.recursosObj()?.controlStocks ?? [])

  rxListaPrecio = handleResource(() => this.articuloDetalleService.findListaPrecios(this.sender().tipinv, this.sender().codart), this.codart)
  lstListaPrecios = computed(() => this.rxListaPrecio.value() ?? [])

  rxDetraccion = handleResource(() => this.articuloDetalleService.findFactorByTipo(64))
  lstDetracciones = computed(() => this.rxDetraccion.value() ?? [])

  rxOperacion = handleResource(() => this.articuloDetalleService.findFactorByTipo(300))
  lstOperaciones = computed(() => this.rxOperacion.value() ?? [])

  rxBienServicio = handleResource(() => this.articuloDetalleService.findFactorByTipo(301))
  lstBienServicios = computed(() => this.rxBienServicio.value() ?? [])

  periodo = this.recursos.getPeriodoActual()

  triggerCostoPromedio = computed(() => {
    const codart = this.sender().codart
    return {
      enabled: !!codart,
      codart,
      tipinv: this.sender().tipinv,
      periodo: this.periodo,
      manual: this.manualCostoTrigger()
    }
  })
  manualCostoTrigger = signal(0)
  rxCostoPromedio = handleResource(
    () => this.triggerCostoPromedio().enabled
      ? this.articuloDetalleService.findCostoPromedio(
        this.sender().tipinv,
        this.sender().codart,
        this.periodo
      )
      : of([]),
    this.triggerCostoPromedio
  )
  lstCostosPromedio = computed(() => this.rxCostoPromedio.value() ?? [])

  triggerStockAlmacen = computed(() => {
    const codart = this.sender().codart
    const tabActivo = this.activeTab()
    const tabStock = this.dataTab().find(t => t.key == 'stock')?.active
    return {
      enabled: !!codart && tabActivo == tabStock,
      codart,
      tipinv: this.sender().tipinv,
      manual: this.manualStockTrigger()
    }
  })
  manualStockTrigger = signal(0)
  rxStockAlmacen = handleResource(
    () => this.triggerStockAlmacen().enabled
      ? this.articuloDetalleService.findStockByAlmacen(
        this.sender().tipinv,
        this.sender().codart,
        0
      )
      : of([]),
    this.triggerStockAlmacen
  )
  lstStockAlmacen = computed(() => this.rxStockAlmacen.value() ?? [])
  haveStockAlmacen = computed(() => this.lstStockAlmacen().length > 0)

  tableHeader = dataTableCostoPromedio
  withFiltro = signal<boolean>(true)
  haveData = computed(() => this.showContent())
  altoContainer = signal<number>(null)

  dataTab = linkedSignal(() => this.handleTab())
  activeTab = signal<number>(1)

  keysDetalleArticulo = DETALLE_ARTICULO
  keysPeticionDocumento = PETICION_DOCUMENTO

  inputs = FORM_INFO_MANTENIMIENTO_ARTICULO

  handleTab() {
    return tabsValidos([], MANTENIMIENTO.CONSULTA)
  }

  @HostListener('window:resize')
  onResize() {
    this.updateAlto()
  }

  constructor() {
    effect(() => {
      if (this.isDefectoSingalFinal() && this.haveInventarios()) {
        this.getInventoryDefault(this.inventariosList())
      }
    })
    effect(() => {
      const { tipinv, codart, descri } = this.sender()
      if (tipinv && codart && !descri) {
        this.codart.apply(codart)
        this.loadDataArticulo({ tipinv, codart })
      }
    })
  }

  updateAlto() {
    this.altoContainer.set(window.innerWidth < 577 ? null : 630);
  }

  loadDataArticulo(art: ArticuloConsultResponse) {
    const { tipinv, codart } = art
    this.articuloService.findArticuloByCodigoV2(tipinv, codart).subscribe({
      next: (res) => {
        this.showContent.set(true)
        this.processData(res)
      },
      error: () => { this.toast.warning('Advertencia', 'No se pudo encontrar resultado al buscar el artículo por código.') }
    })
  }

  getInventoryDefault(list: InventarioSesion[]) {
    if (!validaArray(list)) return
    const defaults = list.filter(item => item.swdefaul == 'S')
    if (defaults.length > 0) {
      this.handleFirstItem(defaults)
      return
    }
    this.handleFirstItem(list)
  }

  handleFirstItem(data: InventarioSesion[]) {
    const firstItem = getFirstItem(data)
    this.sender.update(data => ({ ...data, tipinv: firstItem.tipinv }))
  }

  processData(data: ArticuloConsultResponse) {
    this.showContent.set(true)
    this.sender.update(current => ({
      ...current,
      codart: data.codart ? data.codart : '',
      descri: data.descri ? data.descri : '',
      coduni: data.coduni ? data.coduni : null,
      fmatri: data.fmatri ? data.fmatri : '',
      consto: data.consto ? data.consto : null,
      faccon: data.faccon ? Number(data.faccon).toFixed(4) : '0.0000',
      agrupa: data.agrupa ? data.agrupa : 'N',
      conesp: data.conesp ? data.conesp : 0,
      codbar: data.codbar ? data.codbar : '',
      codprv: data.codprv ? data.codprv : '',
      nompro: data.nompro ? data.nompro : '',
      codoem: data.codoem ? data.codoem : '',
      proart: data.proart ? data.proart : '',
      clases: data.clases ? data.clases : [],
      especificaciones: data.especificaciones ? data.especificaciones : [],
      clasesglobal: data.clasesglobal ? data.clasesglobal : [],
      detraccion: data.detraccion ? data.detraccion : {}
    }))
  }

  findCostoPromedio() {
    if (!validaPeriodo(this.toast, this.periodo)) return
    this.manualCostoTrigger.update(v => v + 1)
  }

  cleanData(disabled: boolean) {
    if (disabled) return
    const tipinv = this.sender().tipinv
    this.sender.set({ ...RESET_SENDER, tipinv })
  }
}