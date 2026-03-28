import { Component, inject } from '@angular/core';
import { DescargasReportesContabilidadService } from '@contabilidad/reportes/shared/descargas-reportes-contabilidad.service';
import { ImpresionesReportesContabilidadService } from '@contabilidad/reportes/shared/impresiones-reportes-contabilidad.service';
import { RecursosService } from '@shared/data-access/recursos.service';
import { validaMes, validaPeriodo } from '@shared/utils/general/validaciones';
import { ToastService, showError, InputComponent, ButtonComponent } from "ng-components-tsi";
import { allMesesObj, allMesesWithApertura } from 'shared-tsi';

@Component({
  selector: 'app-reportes-detracciones',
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
export default class ReportesDetraccionesComponent {
  private readonly recursos = inject(RecursosService)
  private readonly impresiones = inject(ImpresionesReportesContabilidadService)
  private readonly descargas = inject(DescargasReportesContabilidadService)
  private readonly toast = inject(ToastService)

  wlabel = 100
  padding = 'pb-1'

  periodo:number = this.recursos.getPeriodoActual()
  mes: number = this.recursos.getMesActual()
  
  lstMeses = allMesesWithApertura

  validar() {
    if(!validaPeriodo(this.periodo)) return showError(this.toast, 'El periodo ingresado no es válido.')
    if(!validaMes(this.mes)) return showError(this.toast, 'El mes ingresado no es válido.')
    return true
  }

  print = () => {
    if (!this.validar()) return
    this.impresiones.printRegistroComprasDetracciones(this.periodo, this.mes)
  }

  download = () => {
    if (!this.validar()) return
    this.descargas.downloadRegistroComprasDetracciones(this.periodo, this.mes, `Registro-Compra-Detracciones-${this.periodo}-${allMesesObj[this.mes]}.xlsx`)
  }
}

