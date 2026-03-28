import { Component, inject } from '@angular/core';
import { ImpresionesReportesContabilidadService } from '@contabilidad/reportes/shared/impresiones-reportes-contabilidad.service';
import { LISTA_MODO_REPORTE } from '@shared/utils/reportes/constantes';
import { InputComponent, showError, ToastService, ListOptionComponent, ButtonComponent, validaFecha } from "ng-components-tsi";
import { fechaActual } from 'shared-tsi';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { extractYMD } from '@contabilidad/shared/utils/funciones';
import { validaPeriodo } from '@shared/utils/general/validaciones';
import { DescargasReportesContabilidadService } from '@contabilidad/reportes/shared/descargas-reportes-contabilidad.service';

@Component({
  selector: 'app-reportes-guias-internas-relacionadas',
  imports: [InputComponent, ListOptionComponent, ButtonComponent, DobleInputBuscarComponent],
  template: `

    <div class="col-md-12 pb-2">
        <app-button color="gris" icon="imprimir" texto="Imprimir" (accion)="print()" />
        <app-button color="verde" icon="excel" texto="&nbsp;&nbsp;&nbsp;&nbsp;Excel&nbsp;&nbsp;&nbsp;&nbsp;"
            (accion)="download()" />
    </div>

    <div class="row">
      <div class="col-md-12 col-lg-8">

          <fieldset class="mb-3">
            <legend>Filtrar</legend>
            <app-doble-input-buscar label="Proveedor" [wlabel]="wlabel" type="proveedor" [withBuscar2]="true" [withCheckTodos]="true" [isVertical]="true"
            [(valuecod)]="codprov" [(valuedes)]="razonc" [(disabled)]="disabledProveedor" [(allDisabled)]="checkTodos" />
          </fieldset>

          <div class="col-md-12 {{padding}} ">
            <app-input label="Agrupar por" [wlabel]="wlabel" [(value)]="codgroup" type="select" typeKey="number" [lista]="lstGrupos" keyCodigo="codigo" keyDescri="descri" [joinInfo]="true" />
          </div>

          <div class="row">
            <div class="col-lg-6 {{padding}}" >
            <app-input label="Fecha desde" [wlabel]="wlabel" [(value)]="fdesde" type="date"  />
          </div>

          <div class="col-lg-6 {{padding}}" >
            <app-input label="Fecha hasta" [wlabel]="wlabel" [(value)]="fhasta" type="date" />
          </div>
          </div>

          <fieldset class="mt-2">
            <legend>Tipo de impresión</legend>
            <div>
              <app-list-option [(value)]="modo" [lista]="lstModoReporte" type="radio" keyCodigo="codigo" keyDescri="descri" />
            </div>
          </fieldset>

      </div>
    </div>
  `,
  styles: ``
})
export default class ReportesGuiasInternasRelacionadasComponent {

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
    { codigo: 1, descri: 'Guías internas relacionadas a compras' },
    { codigo: 2, descri: 'Guías internas no relacionadas a compras' }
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

  getGrupo = () => this.codgroup == -1 ? null : this.codgroup
  getModo = () => this.modo == 2
  print = () => {
    if (!this.validar()) return
    this.impresiones.printRegistroComprasGuiaInternaRelacionadas(this.getGrupo(), this.fdesde, this.fhasta, this.codprov, this.getModo())
  }

  download = () => {
    if (!this.validar()) return
    this.descargas.downloadRegistroComprasGuiaInternaRelacionadas(this.getGrupo(), this.fdesde, this.fhasta, this.codprov, this.getModo())
  }

}
