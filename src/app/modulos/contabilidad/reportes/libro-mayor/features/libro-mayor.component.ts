import { Component, inject } from '@angular/core';
import { DescargasReportesContabilidadService } from '@contabilidad/reportes/shared/descargas-reportes-contabilidad.service';
import { ImpresionesReportesContabilidadService } from '@contabilidad/reportes/shared/impresiones-reportes-contabilidad.service';
import { RecursosService } from '@shared/data-access/recursos.service';
import { validaMes, validaPeriodo } from '@shared/utils/general/validaciones';
import { SesionService } from 'core-tsi';
import { ButtonComponent, InputComponent, showError, ToastService, HeaderComponent } from "ng-components-tsi";
import { allMesesWithApertura } from 'shared-tsi';

@Component({
  selector: 'app-libro-mayor',
  imports: [InputComponent, ButtonComponent, HeaderComponent],
  template: `

      <div class="px-2">
          
          <div class="row bg-white rounded-2 shadow-sm py-2">
              <div class="w-100">
                  <app-header [title]="title" [withFiltro]="false" [showFiltro]="false" />
              </div>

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

                    <div class="col-lg-8 {{padding}}" >
                      <app-input label="Moneda" [wlabel]="wlabel" [(value)]="moneda" type="select" [lista]="lstMonedas" keyCodigo="codmon" keyDescri="desmon" [withTodos]="false"
                      [firstItemDefault]="true" />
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


          </div>
      </div>
  `,
  styles: ``
})
export default class LibroMayorComponent {

  private readonly sesion = inject(SesionService)
  private readonly recursos = inject(RecursosService)
  private readonly descargas = inject(DescargasReportesContabilidadService)
  private readonly impresiones = inject(ImpresionesReportesContabilidadService)
  private readonly toast = inject(ToastService)

  wlabel = 60
  padding = 'pb-1'
  title = 'Libro mayor'
  periodo: number = this.recursos.getPeriodoActual()
  mes: number = this.recursos.getMesActual()
  moneda: string

  lstMonedas = this.sesion.getMonedas()
  lstMeses = allMesesWithApertura

  validar() {
    if (!validaPeriodo(this.periodo)) return showError(this.toast, 'El periodo ingresado no es válido.')
    if (!validaMes(this.mes)) return showError(this.toast, 'El mes ingresado no es válido.')
    return true
  }

  print = () => {
    if (!this.validar()) return
    this.impresiones.printLibroMayor(this.periodo, this.mes, this.moneda)
  }
  download = () => {
    if (!this.validar()) return
    this.descargas.downloadLibroMayor(this.periodo, this.mes, this.moneda, `Libro_mayor_${this.periodo}_${this.mes}.xlsx`)
  }

}
