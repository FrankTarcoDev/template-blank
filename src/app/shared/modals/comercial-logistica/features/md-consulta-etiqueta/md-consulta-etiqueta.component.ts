import { Component, computed, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { SesionService } from 'core-tsi';
import { ButtonComponent, CheckBoxComponent, DobleInputComponent, DropdownMenuComponent, DropdownOption, handleResource, InputComponent, ListOptionComponent, MdGenericoComponent, NavTabsComponent, TabItemComponent, TABLE_EVENTS, ToastService } from 'ng-components-tsi';
import { dataTableEtiqueta, dataTableMovimientos } from '../../utils/datatable';
import { ConsultasModalesComercialLogisticaService } from '../../data-access/consultas-modales-comercial-logistica.service';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { ConsultaEtiquetasFiltro } from '../../models/consulta-etiquetas-filtro';
import { tipoStockList } from '../../utils/constantes';
import { dropdownAnimationV2 } from '@directive/animaciones/fade-animation';
import { applySwMobile, FORMULARIOS, obtenerInventarioDefault } from 'shared-tsi';
import { DecimalPipe } from '@angular/common';
import { RecursosService } from '@shared/data-access/recursos.service';
import { validationConsultEtiqueta } from '../../utils/validaciones';
import { DescargasModalsComercialLogisticaService } from '../../data-access/descargas-modals-comercial-logistica.service';
import { ImpresionesModalsComercialLogisticaService } from '../../data-access/impresiones-modals-comercial-logistica.service';
import { ModalsComercialLogisticaService } from '../../data-access/modals-comercial-logistica.service';
import { PRINT_FORMAT, PrintMenuOptions, TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { printDocumento } from '@shared/utils/general/functions';
import { ImpresionesGeneralService } from '../../data-access/impresiones-general.service';
import { ImpresionesComercialService } from '@comercial/shared/data-access/impresiones-comercial.service';
import { ImpresionesLogisticaService } from 'modulos/logistica/shared/data-access/impresiones-logistica.service';
import { CustomTotalizer, TableUltimateComponent } from '@shared/utils/general/table-ultimate/table-ultimate.component';
import { ArticuloConsultResponse } from '@archivos/articulo/mantenimiento/models/articulo-consult-response.model';

@Component({
  selector: 'app-md-consulta-etiqueta',
  imports: [DecimalPipe, MdGenericoComponent, ButtonComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent, ListOptionComponent, CheckBoxComponent, TableUltimateComponent, DropdownMenuComponent, NavTabsComponent, TabItemComponent],
  templateUrl: './md-consulta-etiqueta.component.html',
  styleUrl: './md-consulta-etiqueta.component.scss',
  animations: [dropdownAnimationV2]
})

export class MdConsultaEtiquetaComponent {

  private consultasModalesComercialLogisticaService = inject(ConsultasModalesComercialLogisticaService)

  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly impresionesGeneralService = inject(ImpresionesGeneralService)
  private readonly impresionesComercialService = inject(ImpresionesComercialService)
  private readonly impresionesLogisticaService = inject(ImpresionesLogisticaService)
  private readonly impresionesModalsComercialLogisticaService = inject(ImpresionesModalsComercialLogisticaService)
  private readonly descargasModalsComercialLogisticaService = inject(DescargasModalsComercialLogisticaService)
  private readonly decimalPipe = inject(DecimalPipe)
  private readonly sesion = inject(SesionService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)

  totalDiferenciaTpl = viewChild<TemplateRef<any>>('totalDiferenciaTpl')

  title = 'Consulta de etiquetas'
  padding = 'pt-2'
  wlabel = 150

  rxControlStock = handleResource(() => this.consultasModalesComercialLogisticaService.getTipoControlStock())
  lstControlStock = computed(() => this.rxControlStock.value() ?? [])

  rxUbicaciones = handleResource(() => this.consultasModalesComercialLogisticaService.getUbicaciones())
  lstUbicaciones = computed(() => this.rxUbicaciones.value() ?? [])

  inventariosList = this.sesion.getInventarios()
  almacenesList = computed(() => (this.sesion.getAlmacenes() ?? []).filter(l => l.activo && l.tipinv == this.sender().tipinv))
  almacenesMovimientosList = computed(() => (this.sesion.getAlmacenes() ?? []).filter(l => l.activo))

  tipoStockList = tipoStockList

  sender = signal<ConsultaEtiquetasFiltro>({
    tipinv: obtenerInventarioDefault(this.sesion.getInventarios()),
    tipStock: 1,
    codalm: -1,
    etiqueta: '',
    lote: '',
    codart: '',
    desart: '',
    codprov: '',
    desprov: '',
    ubica: -1,
    ancho: '',
    largo: '',
    nrocarrete: '',
    fdesde: this.recursos.getFechaActual(),
    fhasta: this.recursos.getFechaActual(),
    notFecha: false,
    tipoStock: '',
    simpleSearch: true
  })

  senderMovimiento = signal({
    etiqueta: '',
    periodo: this.recursos.getPeriodoActual(),
    codalm: -1,
    notTodos: false
  })

  dataEtiquetasList = signal<any[]>([])
  totalStockEtiquetas = computed(() => { return this.dataEtiquetasList().reduce((sum, item) => sum + (item.STOCK ?? 0), 0) })
  dataMovimientosList = signal<any[]>([])

  haveData = computed(() => (this.dataEtiquetasList().length > 0))

  tableHeader = computed(() => ({
    1: applySwMobile(this.sesion.getGrilla(FORMULARIOS.consulta_etiqueta), dataTableEtiqueta),
    2: dataTableMovimientos.map(col => ['ingresos', 'salidas', 'diferenciaIS'].includes(col.fieldname) ? { ...col, totalizable: true } : col)
  }[this.activeTab()]))

  diferenciaISTotalizer: CustomTotalizer = {
    fieldname: 'diferenciaIS',
    calculate: (rows) => { return rows.reduce((acc, row) => { return acc + ((row['ingresos'] ?? 0) - (row['salidas'] ?? 0)) }, 0) },
    format: (value) => this.decimalPipe.transform(value, '.2-2') || '0.00'
  }

  dataListLength = computed(() => ({
    1: this.dataEtiquetasList().length,
    2: this.dataMovimientosList().length
  }[this.activeTab()]))

  withFiltro = signal<boolean>(true)
  altoContainer = computed(() => this.withFiltro() ? 682 : 453)

  selectedItems = signal<any[]>([])
  selectedEtiquetas = computed<string[]>(() =>
    this.selectedItems().map(item => item?.data?.ETIQUETA)
  )

  activeTab = signal<number>(1)
  dataTab = {
    general: { title: 'General', active: 1, visible: true },
    movimientos: { title: 'Movimientos', active: 2, visible: false }
  }

  disabledArticulo = signal<boolean>(false)

  isMobile = window.innerWidth < 500

  constructor() { window.addEventListener('resize', () => { this.isMobile = window.innerWidth < 500 }) }

  eventHandlers = {
    [TABLE_EVENTS.CLICK]: (data: any) => { if (this.activeTab() == 1) this.findMovimientosEtiqueta(data.ETIQUETA, data.CODALM) }
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers[usecase]
    handler?.(data)
  }

  processData(res: ArticuloConsultResponse) {
    console.log('la res', res)
    this.sender.update(current => {
      const tipoStock = this.lstControlStock().find(el => el.tipo == res.consto)?.descripcion ?? ''
      return { ...current, tipoStock }
    })
  }

  onChangeTipinv(value: number) {
    this.sender.update(data => ({ ...data, tipinv: value, codalm: -1, codart: '', desart: '' }))
    this.disabledArticulo.set(false)
  }

  onChangeTodos() {
    if (this.sender().notFecha) {
      this.sender.update(data => ({ ...data, fdesde: '', fhasta: '' }))
      return
    }
    this.sender.update(data => ({ ...data, fdesde: this.recursos.getFechaActual(), fhasta: this.recursos.getFechaActual() }))
  }

  validations() {
    return validationConsultEtiqueta(this.toast, this.sender(), {
      inventariosList: this.inventariosList,
      almacenesList: this.almacenesList(),
      lstUbicaciones: this.lstUbicaciones()
    })
  }

  findEtiquetas() {
    if (!this.validations()) return
    this.consultasModalesComercialLogisticaService.getEtiquetasGeneral(this.sender()).subscribe({
      next: (res) => {
        this.withFiltro.set(false)
        this.dataEtiquetasList.set(res)
        this.dataTab['movimientos'].visible = false
        this.activeTab.set(1)
      },
      error: () => {
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
        this.dataEtiquetasList.set([])
      }
    })
  }

  optionsDropdownEtiquetas(row: any): DropdownOption[] {
    return [
      { icon: 'trazabilidad', text: 'Trazabilidad', action: () => this.modalsComercialLogisticaService.openTrazabilidad(row.NUMINT) },
      { icon: 'imprimir', text: 'Imprimir', action: () => this.impresionesModalsComercialLogisticaService.printEtiquetaPDF(row.ETIQUETA) }
    ]
  }

  findMovimientosEtiqueta(etiqueta: string, almacen: number) {
    this.senderMovimiento.update(data => ({ ...data, codalm: almacen ?? -1, etiqueta }))
    const { periodo, codalm } = this.senderMovimiento()
    this.consultasModalesComercialLogisticaService.getMovimientosEtiquetas(etiqueta, periodo, codalm).subscribe({
      next: (res) => {
        this.dataMovimientosList.set(res)
        this.dataTab['movimientos'].visible = true
        this.activeTab.set(2)
      },
      error: () => {
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
        this.dataMovimientosList.set([])
      }
    })
  }

  printMenuOptions: Partial<Record<TIPO_DOCUMENTO, PrintMenuOptions[]>> = {
    [TIPO_DOCUMENTO.FACTURA]: [{ text: 'Imprimir', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },],
    [TIPO_DOCUMENTO.BOLETA]: [{ text: 'Imprimir', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },],
    [TIPO_DOCUMENTO.GUIA_REMISION]: [{ text: 'Imprimir', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },],
    [TIPO_DOCUMENTO.GUIA_INTERNA]: [{ text: 'Imprimir', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }],
    [TIPO_DOCUMENTO.TOMA_INVENTARIO]: [{ text: 'Imprimir', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }]
  }

  optionsDropdownMovimientos(row: any): DropdownOption[] {
    const options = (this.printMenuOptions[row.tipdoc] || []).map(op => ({ ...op, action: () => this.printPDFbyTipdoc(row, op.tipo) }))
    return [
      ...options,
      { icon: 'trazabilidad', text: 'Trazabilidad', action: () => this.modalsComercialLogisticaService.openTrazabilidad(row.numint) },
      { icon: 'agregar', text: 'Detalle documento', action: () => this.modalsComercialLogisticaService.openDetalleDocumento(row.numint) }
    ]
  }

  printPDFbyTipdoc(row: any, formato: PRINT_FORMAT) {
    printDocumento({ tipoDocumento: row.tipdoc, numint: row.numint, formato },
      { comercial: this.impresionesComercialService, logistica: this.impresionesLogisticaService, general: this.impresionesGeneralService })
  }

  onAlmacenChange(codalm: number) { this.findMovimientosEtiqueta(this.senderMovimiento().etiqueta, codalm) }

  onChangeMovimientosTodos() {
    if (this.senderMovimiento().notTodos) {
      this.senderMovimiento.update(data => ({ ...data, periodo: -1, codalm: -1 }))
      const { etiqueta, codalm } = this.senderMovimiento()
      this.findMovimientosEtiqueta(etiqueta, codalm)
    }
  }

  downloadExcel() {
    if (!this.validations()) return
    if (this.activeTab() == 1) {
      this.descargasModalsComercialLogisticaService.downloadEtiquetasGeneralExcel(this.sender(), 'Etiquetas.xlsx')
    } else {
      const { etiqueta, periodo, codalm } = this.senderMovimiento()
      this.descargasModalsComercialLogisticaService.downloadMovimientoByEtiquetaExcel(etiqueta, periodo, codalm, `Movimientos - ${etiqueta}.xlsx`)
    }
  }

  printMasivo() { this.impresionesModalsComercialLogisticaService.printEtiquetasMasivoPDF({ etiquetas: this.selectedEtiquetas() }) }
}