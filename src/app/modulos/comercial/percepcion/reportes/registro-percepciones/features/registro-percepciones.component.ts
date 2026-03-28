import { Component, inject, signal } from '@angular/core';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { ButtonComponent, InputComponent, ToastService, validaPeriodo } from 'ng-components-tsi';
import { RegistroPercepcionesFiltro } from '../models/registro-percepciones-filtro.model';
import { allMeses } from 'shared-tsi';
import { Router } from '@angular/router';
import { ImpresionesComercialService } from '@comercial/shared/data-access/impresiones-comercial.service';
import { DescargasComercialService } from '@comercial/shared/data-access/descargas-comercial.service';
import { RecursosService } from '@shared/data-access/recursos.service';

type ModoReporte = 'GENERAL' | 'CLIENTE' | 'REGIMEN'

@Component({
  selector: 'app-registro-percepciones',
  imports: [ButtonComponent, InputComponent, DobleInputBuscarComponent],
  templateUrl: './registro-percepciones.component.html'
})

export class RegistroPercepcionesComponent {

  private readonly impresionesComercialService = inject(ImpresionesComercialService)
  private readonly descargasComercialService = inject(DescargasComercialService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)
  private readonly router = inject(Router)

  padding = 'pt-2'
  wlabel = 160

  mesesList = allMeses

  dataRequest = signal<RegistroPercepcionesFiltro>({
    periodo: this.recursos.getPeriodoActual(),
    mes: -1,
    codcli: '',
    descli: '',
    tipo: null
  })

  mode = signal<ModoReporte>('GENERAL')

  ngOnInit(): void {
    const url = this.router.url
    if (url.includes('cliente')) {
      this.mode.set('CLIENTE')
    } else if (url.includes('regimen')) {
      this.mode.set('REGIMEN')
    } else {
      this.mode.set('GENERAL')
    }
  }

  pdfReports: Record<ModoReporte, () => void> = {
    GENERAL: () => this.impresionesComercialService.printRegistroPercepcionPDF(this.dataRequest()),
    CLIENTE: () => this.impresionesComercialService.printRegistroPercepcionPorClientePDF(this.dataRequest()),
    REGIMEN: () => this.impresionesComercialService.printRegistroRegimenPercepcionPDF(this.dataRequest())
  }

  excelReports: Record<ModoReporte, () => void> = {
    GENERAL: () => this.descargasComercialService.downloadRegistroPercepcionExcel(this.dataRequest(), this.excelName('reporte-registro-percepciones')),
    CLIENTE: () => this.descargasComercialService.downloadRegistroPercepcionPorClienteExcel(this.dataRequest(), this.excelName('reporte-registro-percepciones')),
    REGIMEN: () => this.descargasComercialService.downloadRegistroRegimenPercepcionExcel(this.dataRequest(), this.excelName('reporte-registro-regimen-percepciones'))
  }

  excelName(name: string): string {
    return `${name}-${this.dataRequest().codcli || 'general'}.xlsx`
  }

  validateInputs() {
    if (!validaPeriodo(this.toast, this.dataRequest().periodo)) return false
    return true
  }

  printPDF() {
    if (!this.validateInputs()) return
    this.pdfReports[this.mode()]()
  }

  downloadExcel() {
    if (!this.validateInputs()) return
    this.excelReports[this.mode()]()
  }
}