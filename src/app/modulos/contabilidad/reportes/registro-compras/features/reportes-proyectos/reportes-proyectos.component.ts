import { Component, inject } from '@angular/core';
import { DescargasReportesContabilidadService } from '@contabilidad/reportes/shared/descargas-reportes-contabilidad.service';
import { ImpresionesReportesContabilidadService } from '@contabilidad/reportes/shared/impresiones-reportes-contabilidad.service';
import { RecursosService } from '@shared/data-access/recursos.service';
import { validaMes, validaPeriodo } from '@shared/utils/general/validaciones';
import { ToastService, showError, InputComponent, ButtonComponent } from "ng-components-tsi";
import { allMesesObj, allMesesWithApertura } from 'shared-tsi';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";

@Component({
  selector: 'app-reportes-proyectos',
  imports: [InputComponent, ButtonComponent, DobleInputBuscarComponent],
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
            <app-doble-input-buscar label="Proyecto" [wlabel]="wlabel" type="proyecto" [withBuscar2]="true" [withCheckTodos]="true" [isVertical]="true"
            [(valuecod)]="codproy" [(valuedes)]="desproy" [(disabled)]="disabledProyec" [(allDisabled)]="checkTodos" />
          </fieldset>

          <div class="col-lg-4 {{padding}}" >
            <app-input label="Periodo" [wlabel]="wlabel" [(value)]="periodo" type="number-integer" [maxLength]="4" />
          </div>

          <div class="col-lg-8 {{padding}}" >
            <app-input label="Mes desde" [wlabel]="wlabel" [(value)]="mesDesde" type="select" [lista]="lstMeses" keyCodigo="codigo" keyDescri="descri" [withTodos]="false"/>
          </div>

          <div class="col-lg-8 {{padding}}" >
            <app-input label="Mes hasta" [wlabel]="wlabel" [(value)]="mesHasta" type="select" [lista]="lstMeses" keyCodigo="codigo" keyDescri="descri" [withTodos]="false"/>
          </div>
      </div>

      <!-- <div class="col-md-12 col-lg-4 pt-2">
          <div class="{{padding}}">
            <app-button color="gris" icon="imprimir" texto="Imprimir" (accion)="print()" />
          </div>
          <div class="w-100">
            <app-button color="verde" icon="excel" texto="&nbsp;&nbsp;&nbsp;&nbsp;Excel&nbsp;&nbsp;&nbsp;&nbsp;" (accion)="download()" />
          </div>
      </div> -->
    </div>
  `,
  styles: ``
})
export default class ReportesProyectosComponent {
  private readonly recursos = inject(RecursosService)
  private readonly impresiones = inject(ImpresionesReportesContabilidadService)
  private readonly descargas = inject(DescargasReportesContabilidadService)
  private readonly toast = inject(ToastService)

  wlabel = 100
  padding = 'pb-1'

  periodo:number = this.recursos.getPeriodoActual()
  mesDesde: number = this.recursos.getMesActual()
  mesHasta: number = this.recursos.getMesActual()
  codproy:string = ''
  desproy:string = ''
  disabledProyec: boolean = false
  checkTodos:boolean = true
  
  lstMeses = allMesesWithApertura

  validar() {
    if(!validaPeriodo(this.periodo)) return showError(this.toast, 'El periodo ingresado no es válido.')
    if(!validaMes(this.mesDesde)) return showError(this.toast, 'El mes desde ingresado no es válido.')
    if(!validaMes(this.mesHasta)) return showError(this.toast, 'El mes hasta ingresado no es válido.')
    if(this.mesDesde > this.mesHasta) return showError(this.toast, 'El mes desde no puede ser mayor al mes hasta.')
    if(!this.checkTodos && !this.disabledProyec) return showError(this.toast, 'Debe seleccionar un proyecto o marcar la opción de todos.')
    return true
  }

  print = () => {
    if (!this.validar()) return
    this.impresiones.printRegistroComprasProyecto(this.periodo, this.mesDesde, this.mesHasta, this.codproy, this.desproy)
  }

  download = () => {
    if (!this.validar()) return
    const name = this.checkTodos ? 'General' : this.desproy
    this.descargas.downloadRegistroComprasProyecto(this.periodo, this.mesDesde, this.mesHasta, this.codproy, this.desproy, `Registro-comprasxProyecto-${name}-${allMesesObj[this.mesDesde]}-${allMesesObj[this.mesHasta]}.xlsx`)
  }
}
