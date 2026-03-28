import { Component, computed, inject, signal } from '@angular/core';
import { SesionService } from 'core-tsi';
import { CostoMargenExtractoFiltro } from '../models/costo-margen-extracto-filtro.model';
import { fechaActual } from 'shared-tsi';
import { Router } from '@angular/router';
import { AlertaComponent, AutocompleteComponent, ButtonComponent, CheckBoxComponent, DobleInputComponent, InputComponent, ListOptionComponent, ToastService } from 'ng-components-tsi';
import { ImpresionesComercialService } from '@comercial/shared/data-access/impresiones-comercial.service';
import { DescargasComercialService } from '@comercial/shared/data-access/descargas-comercial.service';
import { validateSelection } from '@shared/utils/general/validaciones';
import { validacionesEnComun } from '../utils/validaciones';
import { CLASES, TIPO_COSTO, TIPO_DESTINO, TIPO_LISTADO } from '../utils/constantes';
import { ArticuloService } from '@archivos/articulo/mantenimiento/data-access/articulo.service';

type ModoReporte = 'COSTO' | 'MARGEN' | 'EXTRACTO'

@Component({
  selector: 'app-costo-margen-extracto',
  imports: [AlertaComponent, ButtonComponent, AutocompleteComponent, InputComponent, DobleInputComponent, CheckBoxComponent,ListOptionComponent],
  templateUrl: './costo-margen-extracto.component.html',
  styleUrl: './costo-margen-extracto.component.scss'
})

export class CostoMargenExtractoComponent {

  private articulosService = inject(ArticuloService)
  private sesion = inject(SesionService)
  private descargasService = inject(DescargasComercialService)
  private impresionesService = inject(ImpresionesComercialService)
  private toast = inject(ToastService)
  private router = inject(Router)

  inventarios = signal<any[]>([
    { tipinv: -1, dtipinv: 'Todos' },
    ...this.sesion.getInventarios()
  ])
  
  sucursales = signal<any[]>(this.sesion.getSucursales())
  monedas = signal<any[]>(this.sesion.getMonedas())
  clasesInventarios = signal<any[]>([])
  codigosClases01 = signal<any[]>([])
  codigosClases02 = signal<any[]>([])

  tipoCosto = TIPO_COSTO
  tipoListado = TIPO_LISTADO
  clases = CLASES
  tipoDestino = TIPO_DESTINO

  dataRequest = signal<CostoMargenExtractoFiltro>({
    tipinv: -1,
    tipdoc: 0,
    tipo: 1,
    incclase: 'N',
    clase01: null,
    codigo: null,
    clase02: null,
    codigo02: null,
    fdesde: fechaActual,
    fhasta: fechaActual,
    codmon: 'PEN',
    resumen: true,
    codsuc: this.sesion.getSucursalSelected(),
    destin: -1
  })
  disabledCodigo01 = signal<boolean>(true)
  disabledCodigo02 = signal<boolean>(true)
  isIncClaseN = computed(() => this.dataRequest().incclase == 'N')

  modo = signal<ModoReporte>('COSTO')
  
  title = computed(() => {
    switch (this.modo()) {
      case 'COSTO': return 'Costo de Ventas'
      case 'MARGEN': return 'Margen de Utilidad'
      default: return 'Extracto de Ventas'
    }
  })

  ngOnInit(): void {
    const currentUrl = this.router.url
    if (currentUrl.includes('costo')) {
      this.modo.set('COSTO')
    } else if (currentUrl.includes('margen')) {
      this._setModoMargenOExtracto('MARGEN')
    } else {
      this._setModoMargenOExtracto('EXTRACTO')
    }
    this.obtenerClasesPorTipoInventario(this.dataRequest().tipinv)
  }

  private _setModoMargenOExtracto(modo: ModoReporte) {
    this.modo.set(modo)
    this.dataRequest.set({
      ...this.dataRequest(),
      tipdoc: 0
    })
    this.tipoCosto = [
      { codigo: 0, descri: 'Todos', id: 'todosTipo' },
      { codigo: 1, descri: 'Ventas', id: 'ventas' },
      { codigo: 2, descri: 'Devolución', id: 'devolucion' }
    ]
  }

  obtenerClasesPorTipoInventario(tipinv: number, isChange?: boolean) {
    this.articulosService.findClassByInventary(tipinv).subscribe({
      next: (res) => {
        const clases = tipinv > 0 ? res : [...new Map(res.map(item => [item.clase, item])).values()]
        this.clasesInventarios.set(clases)
        if (isChange) {
          this.dataRequest.set({
            ...this.dataRequest(),
            clase01: 2,
            clase02: 3
          })
        }
      },
      error: () => {
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
      }
    })
  }

  obtenerCodigos01PorClases(tipinv: number, clase: number, isChange?: boolean) {
    this.articulosService.findCodeByClass(tipinv, clase).subscribe({
      next: (res) => {
        const codigos = [...new Map(res.map(item => [`${item.codigo}-${item.descri}`, item])).values()]
        this.codigosClases01.set(codigos)
        if (isChange) {
          this.dataRequest.set({
            ...this.dataRequest(),
            codigo: res[0].codigo
          })
        }
      },
      error: () => {
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
      }
    })
  }

  obtenerCodigos02PorClases(tipinv: number, clase: number, isChange?: boolean) {
    this.articulosService.findCodeByClass(tipinv, clase).subscribe({
      next: (res) => {
        const codigos = [...new Map(res.map(item => [`${item.codigo}-${item.descri}`, item])).values()]
        this.codigosClases02.set(codigos)
        if (isChange) {
          this.dataRequest.set({
            ...this.dataRequest(),
            codigo02: res[0].codigo
          })
        }
      },
      error: () => {
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
      }
    })
  }

  validacionesEnComun() {
    return validacionesEnComun(
      this.dataRequest,
      this.inventarios,
      this.sucursales,
      this.monedas,
      this.clasesInventarios,
      this.codigosClases01,
      this.codigosClases02,
      this.disabledCodigo01,
      this.disabledCodigo02
    );
  }

  validarAntesDeServicio(): boolean {
    const validations = this.validacionesEnComun()
    return validateSelection(this.toast, validations)
  }

  private imprimirAcciones: Record<ModoReporte, () => void> = {
    'COSTO': () => this.imprimirCostoVentasPDF(),
    'MARGEN': () => this.imprimirMargenUtilidadPDF(),
    'EXTRACTO': () => this.imprimirExtractoVentasPDF()
  };

  private descargarAcciones: Record<ModoReporte, () => void> = {
    'COSTO': () => this.descargarExcelCostoVentas(),
    'MARGEN': () => this.descargarExcelMargenUtilidad(),
    'EXTRACTO': () => this.descargarExcelExtractoVentas()
  };

  imprimirPDF() {
    if (!this.validarAntesDeServicio()) return;
    this.imprimirAcciones[this.modo()]?.();
  }

  descargarExcel() {
    if (!this.validarAntesDeServicio()) return;
    this.descargarAcciones[this.modo()]?.();
  }

  imprimirCostoVentasPDF() {
    this.impresionesService.printCostoVentasPDF(this.dataRequest())
  }

  imprimirMargenUtilidadPDF() {
    this.resumenValue()
    this.impresionesService.printMargenUtilidadPDF(this.dataRequest())
  }

  imprimirExtractoVentasPDF() {
    this.resumenValue()
    this.impresionesService.printExtractoVentasPDF(this.dataRequest())
  }

  descargarExcelCostoVentas() {
    const { tipo, clase } = this.reportDescription()
    this.descargasService.downloadCostoVentasExcel(this.dataRequest(), `Costo de ventas ${tipo} ${clase}.xlsx`)
  }

  descargarExcelMargenUtilidad() {
    const { tipo, clase } = this.reportDescription()
    this.classesDescription()
    this.resumenValue()
    this.descargasService.downloadMargenUtilidadExcel(this.dataRequest(), `Margen utilidad ${tipo} ${clase}.xlsx`)
  }

  descargarExcelExtractoVentas() {
    const { tipo, clase } = this.reportDescription()
    this.resumenValue()
    this.descargasService.downloadExtractoVentasExcel(this.dataRequest(), `Extracto de ventas ${tipo} ${clase}.xlsx`)
  }

  onChangeIncClase(value: string) {
    this.dataRequest.update(data => {
      const updated = { ...data, incclase: value }

      if (value == 'S') {
        this.obtenerClasesPorTipoInventario(updated.tipinv, true)
      } else if (value == 'N') {
        updated.clase01 = null
        updated.clase02 = null
        updated.desclase01 = null
        updated.desclase02 = null
        updated.codigo = null
        updated.codigo02 = null
        this.disabledCodigo01.set(true)
        this.disabledCodigo02.set(true)
      }

      return updated
    })
  }

  onChangeTodos(checked: boolean, value: string) {

    if (value == 'codigos01') {
      this.disabledCodigo01.set(checked)

      if (checked) {
        this.dataRequest.update(data => ({
          ...data,
          codigo: null
        }))
      } else {
        this.obtenerCodigos01PorClases(
          this.dataRequest().tipinv,
          this.dataRequest().clase01,
          true
        )
      }

    } else if (value == 'codigos02') {
      this.disabledCodigo02.set(checked)

      if (checked) {
        this.dataRequest.update(data => ({
          ...data,
          codigo02: null
        }))
      } else {
        this.obtenerCodigos02PorClases(
          this.dataRequest().tipinv,
          this.dataRequest().clase02,
          true
        )
      }
    }
  }

  resumenValue() {
    const value = this.dataRequest().tipo == 1
    this.dataRequest.update(data => ({
      ...data,
      resumen: value
    }))
  }

  reportDescription() {
    const data = this.dataRequest()
    return {
      tipo: data.tipo == 1 ? 'resumido' : 'detallado',
      clase: data.incclase == 'S' ? 'con clase' : 'sin clase'
    }
  }

  classesDescription() {
    if (this.dataRequest().clase01 && this.clasesInventarios()) {
      const claseEncontrada = this.clasesInventarios().find(item => item.clase == this.dataRequest().clase01)
      if (claseEncontrada) {
        this.dataRequest.update((data) => ({
          ...data,
          desclase01: claseEncontrada.descri
        }))
      }
    }

    if (this.dataRequest().clase02 && this.clasesInventarios()) {
      const claseEncontrada = this.clasesInventarios().find(item => item.clase == this.dataRequest().clase02)
      if (claseEncontrada) {
        this.dataRequest.update((data) => ({
          ...data,
          desclase02: claseEncontrada.descri
        }))
      }
    }
  }
}
