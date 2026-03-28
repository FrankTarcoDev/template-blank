import { Component, computed, inject, input, signal } from '@angular/core';
import { RecursosService } from '@shared/data-access/recursos.service';
import { SesionService } from 'core-tsi';
import { showError, ToastService, HeaderComponent, InputComponent, ButtonComponent, DobleInputComponent, CheckBoxComponent, handleResource } from 'ng-components-tsi';
import { ImpresionesReportesContabilidadService } from '../../shared/impresiones-reportes-contabilidad.service';
import { DescargasReportesContabilidadService } from '../../shared/descargas-reportes-contabilidad.service';
import { allMesesObj, allMesesWithApertura, getFirstItem, to, validaArray, validarVacioAndNull } from 'shared-tsi';
import { validaMes, validaPeriodo } from '@shared/utils/general/validaciones';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { TipoAnaliticaService } from '@contabilidad/configuracion/tipos-analitica/data-access/tipo-analitica.service';
import { PlanCuentasService } from '@archivos/plan-cuentas/data-access/plan-cuentas.service';
import { ANALITICA_LIST_BASADO_REPORT } from '@contabilidad/configuracion/tipos-analitica/utils/constantes';
import { SingleClickDirective } from "@directive/loader/single-click.directive";
import { EMPTY } from 'rxjs';

@Component({
  selector: 'app-analitica-cuentas',
  imports: [HeaderComponent, InputComponent, ButtonComponent, DobleInputComponent, DobleInputBuscarComponent, CheckBoxComponent, SingleClickDirective],
  templateUrl: './analitica-cuentas.component.html',
  styles: ``
})
export default class AnaliticaCuentasComponent {

  private readonly sesion = inject(SesionService)
  private readonly recursos = inject(RecursosService)
  private readonly descargas = inject(DescargasReportesContabilidadService)
  private readonly impresiones = inject(ImpresionesReportesContabilidadService)
  private readonly toast = inject(ToastService)

  private analitica = inject(TipoAnaliticaService)
  private cuentas = inject(PlanCuentasService)

  title = input<string>('')

  wlabel = 150
  padding = 'pb-1'
  codtana = signal<number>(null)
  cuenta: string;
  checkCuenta: boolean = true;
  periodo: number = this.recursos.getPeriodoActual()
  mes: number = this.recursos.getMesActual()
  codcli: string;
  razonc: string;
  disabledCli: boolean = false;
  checkCliente: boolean = true
  basado: number


  lstBasado = ANALITICA_LIST_BASADO_REPORT
  lstMeses = allMesesWithApertura

  rxAnalitica = handleResource(() => this.analitica.findAll(true))
  rxCuentas = handleResource(() => this.cuentas.findAll(null, null, null, true, this.codtana()), this.codtana)
  lstAnalitica = computed(() => this.rxAnalitica.value() ?? [])
  lstCuentas = computed(() => this.rxCuentas.value() ?? [])

  cleanCuenta = () => {
    this.checkCuenta = true
    this.cuenta = ''
  }

  changeCheck (mode:boolean) {
    if(mode) this.cuenta = ''
  }

  validar() {
    if (!validarVacioAndNull(this.codtana())) return showError(this.toast, 'Debe seleccionar un tipo de analítica.')
    if (!validaPeriodo(this.periodo)) return showError(this.toast, 'El periodo ingresado no es válido.')
    if (!validaMes(this.mes)) return showError(this.toast, 'El mes ingresado no es válido.')
    return true
  }

  getNameAnalitica = (codtana:number) => this.lstAnalitica().find(a => a.codtana == codtana)?.descri || ''

  print = () => {
    if (!this.validar()) return EMPTY
    return this.impresiones.printAnaliticaCuenta(this.periodo, this.mes, this.codtana(), this.getNameAnalitica(this.codtana()), this.codcli, this.basado, this.cuenta)
  }
  download = () => {
    if (!this.validar()) return
    this.descargas.downloadAnaliticaCuenta(this.periodo, this.mes, this.codtana(), this.getNameAnalitica(this.codtana()), this.codcli, this.basado, this.cuenta, `Reporte_Analitica_${this.periodo}_${allMesesObj[this.mes]}.xlsx`)
  }

}
