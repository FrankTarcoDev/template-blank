import { Component, computed, effect, inject, signal } from '@angular/core';
import { RegistroVentasFiltro } from '../models/registro-ventas-filtro.model';
import { buttonPropertiesExcel, buttonPropertiesPDF } from '../utils/button-properties';
import { DobleInputComponent, DropdownMenuComponent, DropdownOption, InputComponent, ToastService } from 'ng-components-tsi';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { allMeses, fechaActual, ItemGenerico } from 'shared-tsi';
import { SesionService } from 'core-tsi';
import { validateSelection } from '@shared/utils/general/validaciones';
import { DescargasComercialService } from '@comercial/shared/data-access/descargas-comercial.service';
import { ImpresionesComercialService } from '@comercial/shared/data-access/impresiones-comercial.service';
@Component({
  selector: 'app-registro-ventas',
  imports: [DropdownMenuComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent,DropdownMenuComponent],
  templateUrl: './registro-ventas.component.html',
  styleUrl: './registro-ventas.component.scss'
})
export class RegistroVentasComponent {

  private sesion = inject(SesionService)
  private descargasService = inject(DescargasComercialService)
  private impresionesService = inject(ImpresionesComercialService)
  private toast = inject(ToastService)

  sucursales = signal<any[]>(this.sesion.getSucursales())
  vendedores = signal<any[]>(this.sesion.getVendedores())
  lemisiones = signal<any[]>(this.sesion.getlEmisiones())
  tdocumentos = signal<any[]>(this.sesion.getTipoDocumentos())
  motivos = computed(() => this.sesion.getMotivos(this.tipdoc()))
  monedas = signal<any[]>(this.sesion.getMonedas())
  meses = signal<ItemGenerico[]>(allMeses)

  tipdoc = signal<number>(-1)
  dataRequest = signal<RegistroVentasFiltro>({
    razonc: this.sesion.getSession().empresa,
    ruc: this.sesion.getSession().ruc,
    periodo: '',
    mes: null,
    tipdoc: -1,
    codsuc: this.sesion.getSucursalSelected(),
    lugemi: -1,
    codmot: -1,
    sucursalDescri: '',
    lugemiDescri: '',
    tipdocDescri: '',
    motivoDescri: '',
    nombreMes: '',
    codcli: '',
    descli: '',
    codven: -1,
    codvenDesc: '',
    fdesde: fechaActual,
    fhasta: fechaActual,
    moneda: 'PEN'
  })

  buttonPropertiesExcel = buttonPropertiesExcel
  buttonPropertiesPDF = buttonPropertiesPDF

  opcionesDropdownExcel(): DropdownOption[] {
    return [
      {
        icon: 'descargar',
        text: 'Exportar formato estándar',
        action: () => this.descargarExcelFormatoEstandar()
      },
      {
        icon: 'descargar',
        text: 'Exportar formato extendido',
        action: () => this.descargarExcelFormatoExtendido()
      },
      {
        icon: 'descargar',
        text: 'Exportar formato proyecto',
        action: () => this.descargarExcelFormatoProyecto()
      }
    ]
  }

  opcionesDropdownPDF(): DropdownOption[] {
    return [
      {
        icon: 'imprimir',
        text: 'Detallado',
        action: () => this.imprimirPDFDetallado()
      },
      {
        icon: 'imprimir',
        text: 'Resumido',
        action: () => this.imprimirPDFResumido()
      }
    ]
  }

  constructor() {
    effect(() => {
      this.tipdoc()
      this.dataRequest.update((data) => ({
        ...data,
        codmot: -1
      }))
    })
  }

  validateInputs(): boolean {
    if (!this.validateFechas()) return false
    return true
  }

  validateFechas(): boolean {
    return validateSelection(this.toast, [{
      value: this.dataRequest().fdesde,
      listName: 'desde',
      compareWith: this.dataRequest().fhasta,
      validationType: 'dateRange' as const
    }])
  }


  descargarExcelFormatoEstandar() {
    this.dataRequest.update(data => ({ ...data, tipdoc: this.tipdoc() }))

    if (!this.validateInputs()) return
    this.obtenerDataFecha()
    this.descargasService.descargarRegistroVentasEstandarExcel(this.dataRequest(), 'Registro de ventas.xlsx')
  }

  descargarExcelFormatoExtendido() {
    this.dataRequest.update(data => ({ ...data, tipdoc: this.tipdoc() }))

    if (!this.validateInputs()) return
    this.obtenerDataFecha()
    this.descargasService.descargarRegistroVentasExtendidoExcel(this.dataRequest(), 'Registro de ventas extendido.xlsx')
  }
  descargarExcelFormatoProyecto() {
    this.dataRequest.update(data => ({ ...data, tipdoc: this.tipdoc() }))

    if (!this.validateInputs()) return
    this.obtenerDataFecha()
    this.descargasService.descargarRegistroVentasProyectoExcel(this.dataRequest(), 'Registro de ventas proyecto.xlsx')
  }

  imprimirPDFDetallado() {
    this.dataRequest.update(data => ({ ...data, tipdoc: this.tipdoc() }))

    if (!this.validateInputs()) return
    this.obtenerDescripciones()
    this.impresionesService.imprimirRegistroVentasDetalladoPDF(this.dataRequest())
  }

  imprimirPDFResumido() {
    this.dataRequest.update(data => ({ ...data, tipdoc: this.tipdoc() }))

    if (!this.validateInputs()) return
    this.obtenerDescripciones()
    this.impresionesService.imprimirRegistroVentasResumidoPDF(this.dataRequest())
  }

  obtenerDataFecha() {
    let arreglotemp = this.dataRequest().fdesde.split('-')

    let codmes = Number(arreglotemp[1])
    if (codmes >= 1 && codmes <= 12) {
      this.dataRequest.update((data) => ({
        ...data,
        nombreMes: this.meses()[codmes - 1].descri + ' - '
      }))
    } else {
      this.dataRequest.update((data) => ({
        ...data,
        nombreMes: 'Mes inválido'
      }))
    }
    this.dataRequest.update((data) => ({
      ...data,
      periodo: arreglotemp[0]
    }))
  }

  obtenerDescripciones() {
    const setDescripcion = (lista: any[], codigo: string, campoCodigo: string, campoDescripcion: string, destino: string) => {
      const valorActual = this.dataRequest()[codigo]
      const seleccionada = lista.find(item => item[campoCodigo] == valorActual)

      this.dataRequest.update((data) => ({
        ...data,
        [destino]: seleccionada ? seleccionada[campoDescripcion] : 'Todos'
      }))
    }

    setDescripcion(this.sucursales(), 'codsuc', 'codsuc', 'sucursal', 'sucursalDescri')
    setDescripcion(this.lemisiones(), 'lugemi', 'codemi', 'descri', 'lugemiDescri')
    setDescripcion(this.tdocumentos(), 'tipdoc', 'tipdoc', 'descri', 'tipdocDescri')
    setDescripcion(this.motivos(), 'codmot', 'codmot', 'desmot', 'motivoDescri')
    setDescripcion(this.vendedores(), 'codven', 'codven', 'descven', 'codvenDesc')
  }
}
