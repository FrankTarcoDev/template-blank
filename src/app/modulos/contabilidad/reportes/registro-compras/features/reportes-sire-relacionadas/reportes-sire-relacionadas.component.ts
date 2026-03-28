import { Component, inject } from '@angular/core';
import { ImpresionesReportesContabilidadService } from '@contabilidad/reportes/shared/impresiones-reportes-contabilidad.service';
import { LISTA_MODO_REPORTE } from '@shared/utils/reportes/constantes';
import { showError, ToastService, validaFecha, ButtonComponent, InputComponent } from "ng-components-tsi";
import { fechaActual } from 'shared-tsi';
import { extractYMD } from '@contabilidad/shared/utils/funciones';
import { validaPeriodo } from '@shared/utils/general/validaciones';
import { DescargasReportesContabilidadService } from '@contabilidad/reportes/shared/descargas-reportes-contabilidad.service';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";

@Component({
  selector: 'app-reportes-sire-relacionadas',
  imports: [ButtonComponent, DobleInputBuscarComponent, InputComponent],
  templateUrl: './reportes-sire-relacionadas.component.html',
  styles: ``
})
export default class ReportesSireRelacionadasComponent {

  private readonly impresiones = inject(ImpresionesReportesContabilidadService)
  private readonly descargas = inject(DescargasReportesContabilidadService)
  private readonly toast = inject(ToastService)

  wlabel = 90
  padding = 'pb-1'

  fdesde:string = fechaActual
  fhasta:string = fechaActual
  codgroup: number = 1
  modo:number = 2
  
  codprov:string = ''
  razonc:string = ''
  disabledProveedor: boolean = false
  checkTodos:boolean = true

  lstModoReporte = LISTA_MODO_REPORTE

  lstGrupos = [
    { codigo: 1, descri: 'Reg.Compras relacionadas al SIRE' },
    { codigo: 2, descri: 'Reg.Compras no relacionadas al SIRE' }
  ]

  validar() {
    const fec = extractYMD(this.fdesde)
    const fecHasta = extractYMD(this.fhasta)

    if(!fec) return showError(this.toast, 'La fecha desde ingresada no es válida.')
    if(!fecHasta) return showError(this.toast, 'La fecha hasta ingresada no es válida.')
    if(!validaPeriodo(fec.year)) return showError(this.toast, 'El periodo de la fecha desde no es válido.') 
    if(!validaPeriodo(fecHasta.year)) return showError(this.toast, 'El periodo de la fecha hasta no es válido.')
    if(!validaFecha(this.toast, this.fdesde, this.fhasta)) return false
    if(!this.checkTodos && !this.disabledProveedor) return showError(this.toast, 'Debe seleccionar un proveedor o marcar la opción de todos.')
    return true
  }

  getGrupo = () => Math.max(this.codgroup, 0)

  print = () => {
    if (!this.validar()) return
    this.impresiones.printRegistroComprasSireRelacionadas(this.getGrupo(), this.fdesde, this.fhasta, this.codprov)
  }

}
