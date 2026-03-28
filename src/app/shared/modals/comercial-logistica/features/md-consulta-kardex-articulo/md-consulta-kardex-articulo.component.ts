import { Component, computed, effect, inject, signal } from '@angular/core';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { SesionService } from 'core-tsi';
import { ButtonComponent, CellRendered, DobleInputComponent, DropdownMenuComponent, DropdownOption, handleResource, InputComponent, MdGenericoComponent, TABLE_EVENTS, TableUltimateComponent, ToastService } from 'ng-components-tsi';
import { allMesesWithApertura, FACTORES, obtenerInventarioDefault, PERMISOS } from 'shared-tsi';
import { ConsultaKardexArticuloFiltro } from '../../models/consulta-kardex-articulo-filtro';
import { RecursosService } from '@shared/data-access/recursos.service';
import { dataTableConsultaKardexArticulo } from '../../utils/datatable';
import { ConsultasModalesComercialLogisticaService } from '../../data-access/consultas-modales-comercial-logistica.service';
import { KardexList, KardexTotales } from '../../models/comercial-logistica-response.model';
import { DescargasModalsComercialLogisticaService } from '../../data-access/descargas-modals-comercial-logistica.service';
import { PRINT_FORMAT, PrintMenuOptions, TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { printDocumento } from '@shared/utils/general/functions';
import { ImpresionesGeneralService } from '../../data-access/impresiones-general.service';
import { ImpresionesComercialService } from '@comercial/shared/data-access/impresiones-comercial.service';
import { ImpresionesLogisticaService } from 'modulos/logistica/shared/data-access/impresiones-logistica.service';
import { ModalsComercialLogisticaService } from '../../data-access/modals-comercial-logistica.service';
import { validationConsultKardexArticulo } from '../../utils/validaciones';
import { ArticuloConsultResponse } from '@archivos/articulo/mantenimiento/models/articulo-consult-response.model';
import { renderDecimal } from '@shared/utils/general/render-table';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-md-consulta-kardex-articulo',
  imports: [DecimalPipe, MdGenericoComponent, ButtonComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent, TableUltimateComponent, DropdownMenuComponent],
  templateUrl: './md-consulta-kardex-articulo.component.html'
})

export class MdConsultaKardexArticuloComponent {

  private consultasModalesComercialLogisticaService = inject(ConsultasModalesComercialLogisticaService)

  private readonly descargasModalsComercialLogisticaService = inject(DescargasModalsComercialLogisticaService)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly impresionesGeneralService = inject(ImpresionesGeneralService)
  private readonly impresionesComercialService = inject(ImpresionesComercialService)
  private readonly impresionesLogisticaService = inject(ImpresionesLogisticaService)
  private readonly sesion = inject(SesionService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)


  title = 'Consulta de kardex por artículo'
  padding = 'pt-2'
  wlabel = 150

  rxControlStock = handleResource(() => this.consultasModalesComercialLogisticaService.getTipoControlStock())
  lstControlStock = computed(() => this.rxControlStock.value() ?? [])

  mesesList = allMesesWithApertura
  inventariosList = this.sesion.getInventarios()
  almacenesList = computed(() => (this.sesion.getAlmacenes() ?? []).filter(l => l.activo && l.tipinv == this.sender().tipinv))

  sender = signal<ConsultaKardexArticuloFiltro>({
    tipinv: obtenerInventarioDefault(this.sesion.getInventarios()),
    codart: '',
    desart: '',
    periodo: this.recursos.getPeriodoActual(),
    mes: this.recursos.getMesActual(),
    codalm: -1,
    etiqueta: '',
    lote: '',
    tipoStock: '',
    simpleSearch: true
  })

  dataList = signal<KardexList[]>([])
  haveData = computed(() => (this.dataList().length > 0))
  totalDataList = computed(() => this.dataList().length)

  kardexTotales = signal<KardexTotales>(null)
  havekardexTotales = computed(() => this.kardexTotales() != null)

  tableHeader = dataTableConsultaKardexArticulo

  tableHeaderComputed = computed(() => {
    const decimal = this.sesion.getFactorByKey(FACTORES.numeroDeDecimalesParaPrecioEnLogistica.key) ?? 2
    return this.tableHeader
      .filter(col => {
        if (this.showCostos) return true
        return !['tcos01', 'costot01', 'tcos02', 'costot02'].includes(col.fieldname)
      }).map(col => col.tipo == 'decimal' ? { ...col, decimales: decimal } : col)
  })

  altoContainer = 498

  condicionesCeldas: CellRendered[] = [
    renderDecimal(['ingresos', 'salidas', 'saldocalculado'], this.sesion.getFactorByKey(FACTORES.numeroDeDecimalesParaPrecioEnLogistica.key))
  ]

  showCostos = this.sesion.getPropiedadByKey(PERMISOS.visualizaCostos.key) == true

  disabledArticulo = signal<boolean>(false)

  constructor() {
    effect(() => {
      if (!this.disabledArticulo()) {
        this.dataList.set([])
        this.kardexTotales.set(null)
      }
    })
  }

  eventHandlers = {
    [TABLE_EVENTS.DOUBLE_CLICK]: (row: KardexList) => {
      const opcionesA4 = (this.printMenuOptions[row.tipdoc] || []).filter(op => op.tipo == PRINT_FORMAT.A4).map(op => ({ ...op, action: () => this.printPDFbyTipdoc(row, op.tipo) }));
      if (opcionesA4.length > 0) opcionesA4[0].action()
    }
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers[usecase]
    handler?.(data)
  }

  onChangeTipinv(value: number) {
    this.sender.update(data => ({ ...data, tipinv: value, codalm: -1, codart: '', desart: '' }))
    this.disabledArticulo.set(false)
  }

  processData(res: ArticuloConsultResponse) {
    this.sender.update(current => {
      const tipoStock = this.lstControlStock().find(el => el.tipo == res.consto)?.descripcion ?? ''
      return { ...current, consto: res.consto ?? null, tipoStock }
    })
  }

  validations() {
    return validationConsultKardexArticulo(this.toast, this.sender(), {
      inventariosList: this.inventariosList,
      almacenesList: this.almacenesList()
    })
  }

  findAll() {
    if (!this.validations()) return
    this.consultasModalesComercialLogisticaService.getKardexByArticulo(this.sender()).subscribe({
      next: (res) => {
        this.dataList.set(res.kardex)
        this.kardexTotales.set(res.kardexTotales)
      },
      error: () => {
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
        this.dataList.set([])
      }
    })
  }

  printMenuOptions: Partial<Record<TIPO_DOCUMENTO, PrintMenuOptions[]>> = {
    [TIPO_DOCUMENTO.FACTURA]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },
      { text: 'Imprimir Ticket', icon: 'imprimir', tipo: PRINT_FORMAT.TICKET }
    ],
    [TIPO_DOCUMENTO.BOLETA]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },
      { text: 'Imprimir Ticket', icon: 'imprimir', tipo: PRINT_FORMAT.TICKET }
    ],
    [TIPO_DOCUMENTO.COTIZACION]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },
      { text: 'Imprimir A4 con descuentos', icon: 'imprimir', tipo: PRINT_FORMAT.A4DESC },
      { text: 'Imprimir ticket', icon: 'imprimir', tipo: PRINT_FORMAT.TICKET },
    ],
    [TIPO_DOCUMENTO.ORDEN_PEDIDO]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },
      { text: 'Imprimir A4 con códigos adicionales', icon: 'imprimir', tipo: PRINT_FORMAT.A4ADIC },
    ],
    [TIPO_DOCUMENTO.GUIA_REMISION]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },
      { text: 'Imprimir ticket', icon: 'imprimir', tipo: PRINT_FORMAT.TICKET },
    ],
    [TIPO_DOCUMENTO.GUIA_INTERNA]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ],
    [TIPO_DOCUMENTO.TOMA_INVENTARIO]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ],
    [TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ],
    [TIPO_DOCUMENTO.GUIA_INTERNA_SERVICIOS]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ]
  }

  optionsDropdown(row: KardexList): DropdownOption[] {
    const options = (this.printMenuOptions[row.tipdoc] || []).map(op => ({ ...op, action: () => this.printPDFbyTipdoc(row, op.tipo) }))
    return [
      ...options,
      {
        icon: 'trazabilidad',
        text: 'Trazabilidad',
        action: () => this.modalsComercialLogisticaService.openTrazabilidad(row.numint)
      },
      {
        icon: 'agregar',
        text: 'Detalle documento',
        action: () => this.modalsComercialLogisticaService.openDetalleDocumento(row.numint)
      }
    ]
  }

  printPDFbyTipdoc(row: KardexList, formato: PRINT_FORMAT) {
    printDocumento({ tipoDocumento: row.tipdoc, numint: row.numint, formato },
      { comercial: this.impresionesComercialService, logistica: this.impresionesLogisticaService, general: this.impresionesGeneralService })
  }

  downloadExcel() {
    if (!this.validations()) return
    this.descargasModalsComercialLogisticaService.downloadKardexByArticuloExcel(this.sender(), 'Kardex por artículo.xlsx')
  }
}