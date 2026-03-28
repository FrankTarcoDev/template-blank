import { Component, inject, input } from '@angular/core';
import { RecursosService } from '@shared/data-access/recursos.service';
import { SesionService } from 'core-tsi';
import { DescargasReportesContabilidadService } from '../../shared/descargas-reportes-contabilidad.service';
import { ImpresionesReportesContabilidadService } from '../../shared/impresiones-reportes-contabilidad.service';
import { showError, ToastService, InputComponent, ButtonComponent, HeaderComponent } from 'ng-components-tsi';
import { allMesesWithApertura } from 'shared-tsi';
import { validaPeriodo } from '@shared/utils/general/validaciones';

@Component({
  selector: 'app-acumulado-anual',
  imports: [InputComponent, ButtonComponent, HeaderComponent],
  templateUrl: './acumulado-anual.component.html',
  styles: ``
})
export default class AcumuladoAnualComponent {

  private readonly sesion = inject(SesionService)
  private readonly recursos = inject(RecursosService)
  private readonly descargas = inject(DescargasReportesContabilidadService)
  private readonly impresiones = inject(ImpresionesReportesContabilidadService)
  private readonly toast = inject(ToastService)

  wlabel = 60
  padding = 'pb-1'
  title = input<string>('')
  periodo: number = this.recursos.getPeriodoActual()
  nivel:number = 1
  moneda: string

  lstMonedas = this.sesion.getMonedas()
  lstMeses = allMesesWithApertura

  validar() {
    if (!validaPeriodo(this.periodo)) return showError(this.toast, 'El periodo ingresado no es válido.')
    return true
  }

  getMoneda = (codmon:string) => this.lstMonedas.find(m => m.codmon == codmon)?.desmon || ''

  print = () => {
    if (!this.validar()) return
    this.impresiones.printAcumuladoAnualSaldoCuenta(this.periodo, this.nivel, this.moneda, this.getMoneda(this.moneda))
  }
  download = () => {
    if (!this.validar()) return
    this.descargas.downloadAcumuladoAnualSaldoCuenta(this.periodo, this.nivel, this.moneda, this.getMoneda(this.moneda), `Acumulado_Anual_Saldo_Cuentas_${this.periodo}.xlsx`)
  }

}
