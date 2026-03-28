import { Component, inject, signal } from '@angular/core';
import { SesionService } from 'core-tsi';
import { ButtonComponent, DobleInputComponent, DropdownMenuComponent, DropdownOption, HeaderComponent, InputComponent, ToastService } from 'ng-components-tsi';
import { buttonPropertiesPDF } from '../utils/button-properties';
import { validateSelection } from '@shared/utils/general/validaciones';
import { allMeses, ItemGenerico } from 'shared-tsi';
import { RegistroGuiasFiltro } from '../models/registro-guias-filtro.model';
import { ImpresionesComercialService } from '@comercial/shared/data-access/impresiones-comercial.service';
import { DescargasComercialService } from '@comercial/shared/data-access/descargas-comercial.service';

@Component({
  selector: 'app-registro-guias',
  imports: [ButtonComponent, DropdownMenuComponent, InputComponent, DobleInputComponent],
  templateUrl: './registro-guias.component.html',
  styleUrl: './registro-guias.component.scss'
})
export class RegistroGuiasComponent {
  private sesion = inject(SesionService)
  private descargasService = inject(DescargasComercialService)
  private impresionesService = inject(ImpresionesComercialService)
  private toast = inject(ToastService)

  meses = signal<ItemGenerico[]>(allMeses)
  sucursales = signal<any[]>(this.sesion.getSucursales())
  lemisiones = signal<any[]>(this.sesion.getlEmisiones())
  motivos = signal<any[]>(this.sesion.getMotivos(102))
  situaciones = signal<any[]>(this.sesion.getSituaciones(102))

  mesActual = signal(new Date().getMonth() + 1)
  anioActual = signal(new Date().getFullYear())

  dataRequest = signal<RegistroGuiasFiltro>({
    periodo: this.anioActual(),
    mes: this.mesActual(),
    codsuc: this.sesion.getSucursalSelected(),
    lugemi: -1,
    codmot: -1,
    sucursalDescri: '',
    lugemiDescri: '',
    motivoDescri: '',
    situac: '-1'
  })

  buttonPropertiesPDF = buttonPropertiesPDF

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


  validateInputs(): boolean {
    const validations = [
      {
        value: this.dataRequest().periodo,
        listName: 'periodo',
        validationType: 'periodLength' as const
      }
    ]
    return validateSelection(this.toast, validations)
  }

  imprimirPDFDetallado() {
    if (!this.validateInputs()) return
    this.obtenerDescripciones()
    this.impresionesService.printRegistroGuiasDetalladoPDF(this.dataRequest())
  }

  imprimirPDFResumido() {
    if (!this.validateInputs()) return
    this.obtenerDescripciones()
    this.impresionesService.printRegistroGuiasResumidoPDF(this.dataRequest())
  }

  descargarExcelRegistroGuias() {
    if (!this.validateInputs()) return
    this.obtenerDescripciones()
    this.descargasService.downloadRegistroGuiasExcel(this.dataRequest(), 'Registro de guias.xlsx')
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
    setDescripcion(this.motivos(), 'codmot', 'codmot', 'desmot', 'motivoDescri')
  }
}
