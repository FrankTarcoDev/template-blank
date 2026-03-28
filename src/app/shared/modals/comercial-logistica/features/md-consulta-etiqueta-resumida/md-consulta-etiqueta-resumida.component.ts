import { Component, computed, inject, signal } from '@angular/core';
import { SesionService } from 'core-tsi';
import { ButtonComponent, DobleInputComponent, InputComponent, MdGenericoComponent, NavTabsComponent, TabItemComponent, TABLE_EVENTS, TableUltimateComponent, ToastService } from 'ng-components-tsi';
import { dataTableDioptria, dataTableEtiqueta, dataTableMovimientos, dataTableResumen } from '../../utils/datatable';
import { ConsultasModalesComercialLogisticaService } from '../../data-access/consultas-modales-comercial-logistica.service';
import { validationConsultEtiquetasResumida } from '../../utils/validaciones';
import { obtenerInventarioDefault } from 'shared-tsi';

@Component({
  selector: 'app-md-consulta-etiqueta-resumida',
  imports: [MdGenericoComponent, ButtonComponent, InputComponent, DobleInputComponent, TableUltimateComponent, NavTabsComponent, TabItemComponent],
  templateUrl: './md-consulta-etiqueta-resumida.component.html'
})

export class MdConsultaEtiquetaResumidaComponent {

  private consultasModalesComercialLogisticaService = inject(ConsultasModalesComercialLogisticaService)

  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  title = 'Consulta de etiquetas resumida'
  padding = 'pt-2'
  wlabel = 150

  inventariosList = this.sesion.getInventarios()

  tipinv: number = obtenerInventarioDefault(this.sesion.getInventarios())
  desart: string = ''

  dataResumenList = signal<any[]>([])
  dataDioptriaList = signal<any[]>([])
  dataEtiquetasList = signal<any[]>([])
  dataMovimientosList = signal<any[]>([])

  haveData = computed(() => (this.dataResumenList().length > 0))
  selectedRow = signal<any>(null)
  articuloSelected = computed(() => {
    const row = this.selectedRow()
    return row ? `${row.codart} - ${row.desart}` : ''
  })

  tableHeader = computed(() => ({
    1: dataTableResumen,
    2: dataTableDioptria,
    3: dataTableEtiqueta,
    4: dataTableMovimientos
  }[this.activeTab()]))

  dataListLength = computed(() => ({
    1: this.dataResumenList().length,
    2: this.dataDioptriaList().length,
    3: this.dataEtiquetasList().length,
    4: this.dataEtiquetasList().length
  }[this.activeTab()]))

  altoContainer = 468

  activeTab = signal<number>(1)
  dataTab = {
    resumen: { title: 'Resumen', active: 1, visible: true },
    dioptria: { title: 'Agrupado por dioptria', active: 2, visible: false },
    etiqueta: { title: 'Agrupado por etiqueta', active: 3, visible: false },
    movimientos: { title: 'Movimientos', active: 4, visible: false }
  }

  eventHandlers = {
    [TABLE_EVENTS.CLICK]: (data: any) => {
      this.selectedRow.set(data)
      if (this.activeTab() == 1) {
        this.findAgrupadoDioptria(data.codart)
      } else if (this.activeTab() == 2) {
        this.findArticulosEtiqueta(data.codart, data.ancho)
      } else if (this.activeTab() == 3) {
        this.findMovimientosEtiqueta(data.ETIQUETA)
      }
    }
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers[usecase]
    handler?.(data)
  }

  validations() {
    return validationConsultEtiquetasResumida(this.toast, this.tipinv, this.desart, {
      inventariosList: this.inventariosList
    })
  }

  findResumen() {
    if (!this.validations()) return
    this.consultasModalesComercialLogisticaService.getResumenEtiquetas(this.tipinv, this.desart).subscribe({
      next: (res) => { this.dataResumenList.set(res) },
      error: () => {
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
        this.dataResumenList.set([])
      }
    })
  }

  findAgrupadoDioptria(codart: string) {
    if (!this.validations()) return
    this.consultasModalesComercialLogisticaService.getResumenAnchoEtiquetas(this.tipinv, codart).subscribe({
      next: (res) => {
        this.dataDioptriaList.set(res)
        this.dataTab['dioptria'].visible = true
        this.dataTab['etiqueta'].visible = false
        this.dataTab['movimientos'].visible = false
        this.activeTab.set(2)
      },
      error: () => {
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
        this.dataDioptriaList.set([])
      }
    })
  }

  findArticulosEtiqueta(codart: string, ancho: number) {
    if (!this.validations()) return
    this.consultasModalesComercialLogisticaService.getArticulosEtiquetas(this.tipinv, codart, ancho).subscribe({
      next: (res) => {
        this.dataEtiquetasList.set(res)
        this.dataTab['etiqueta'].visible = true
        this.dataTab['movimientos'].visible = false
        this.activeTab.set(3)
      },
      error: () => {
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
        this.dataEtiquetasList.set([])
      }
    })
  }

  findMovimientosEtiqueta(etiqueta: string) {
    if (!this.validations()) return
    this.consultasModalesComercialLogisticaService.getMovimientosEtiquetas(etiqueta).subscribe({
      next: (res) => {
        this.dataMovimientosList.set(res)
        this.dataTab['movimientos'].visible = true
        this.activeTab.set(4)
      },
      error: () => {
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
        this.dataMovimientosList.set([])
      }
    })
  }
}