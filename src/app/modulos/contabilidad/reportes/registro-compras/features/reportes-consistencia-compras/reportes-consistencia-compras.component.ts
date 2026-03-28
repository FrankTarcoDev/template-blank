import { Component, inject } from '@angular/core';
import { DescargasReportesContabilidadService } from '@contabilidad/reportes/shared/descargas-reportes-contabilidad.service';
import { ImpresionesReportesContabilidadService } from '@contabilidad/reportes/shared/impresiones-reportes-contabilidad.service';
import { RecursosService } from '@shared/data-access/recursos.service';
import { validaMes, validaPeriodo } from '@shared/utils/general/validaciones';
import { InputComponent, ButtonComponent, ToastService, showError } from "ng-components-tsi";
import { allMesesObj, allMesesWithApertura } from 'shared-tsi';

@Component({
  selector: 'app-reportes-consistencia-compras',
  imports: [InputComponent, ButtonComponent],
  template: `
    <div class="col-md-12 pb-2">
        <app-button color="gris" icon="imprimir" texto="Imprimir" (accion)="print()" />
        <app-button color="verde" icon="excel" texto="&nbsp;&nbsp;&nbsp;&nbsp;Excel&nbsp;&nbsp;&nbsp;&nbsp;"
            (accion)="download()" />
    </div>

    <div class="row">
      <div class="col-md-12 col-lg-8">
          <div class="col-lg-4 {{padding}}" >
            <app-input label="Periodo" [wlabel]="wlabel" [(value)]="periodo" type="number-integer" [maxLength]="4" />
          </div>

          <div class="col-lg-8 {{padding}}" >
            <app-input label="Mes" [wlabel]="wlabel" [(value)]="mes" type="select" [lista]="lstMeses" keyCodigo="codigo" keyDescri="descri" [withTodos]="false"/>
          </div>
          
          <div class="col-lg-4 {{padding}}" >
            <app-input label="Asiento desde" [wlabel]="wlabel" [(value)]="asientoDesde" type="number" />
          </div>

          <div class="col-lg-4 {{padding}}" >
            <app-input label="Asiento hasta" [wlabel]="wlabel" [(value)]="asientoHasta" type="number"/>
          </div>
      </div>

      <!-- <div class="col-md-12 col-lg-4">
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
export default class ReportesConsistenciaComprasComponent {

  private readonly recursos = inject(RecursosService)
  private readonly impresiones = inject(ImpresionesReportesContabilidadService)
  private readonly descargas = inject(DescargasReportesContabilidadService)
  private readonly toast = inject(ToastService)

  wlabel = 100
  padding = 'pb-1'

  periodo:number = this.recursos.getPeriodoActual()
  mes: number = this.recursos.getMesActual()
  asientoDesde:number = null
  asientoHasta:number = null
  
  lstMeses = allMesesWithApertura

  validar() {
    if(!validaPeriodo(this.periodo)) return showError(this.toast, 'El periodo ingresado no es válido.')
    if(!validaMes(this.mes)) return showError(this.toast, 'El mes ingresado no es válido.')
    if(!this.asientoDesde) return showError(this.toast, 'Debe ingresar un valor en el campo asiento desde.')
    if(!this.asientoHasta) return showError(this.toast, 'Debe ingresar un valor en el campo asiento hasta.')
    if(this.asientoDesde > this.asientoHasta) return showError(this.toast, 'El asiento desde no puede ser mayor al asiento hasta.')
    return true
  }

  print = () => {
    if (!this.validar()) return
    this.impresiones.printRegistroComprasConsistencia(this.periodo, this.mes, this.asientoDesde, this.asientoHasta)
  }

  download = () => {
    if (!this.validar()) return
    this.descargas.downloadRegistroComprasConsistencia(this.periodo, this.mes, this.asientoDesde, this.asientoHasta, `Consistencia de compras-${allMesesObj[this.mes]}`)
  }

}
