import { Component, inject } from '@angular/core';
import { TipoCambioReportService } from '@archivos/tipo-cambio/data-access/tipo-cambio-report.service';
import { RecursosService } from '@shared/data-access/recursos.service';
import { AlertErrorService, InputComponent, MdGenericoComponent, ToastService, validaPeriodo } from 'ng-components-tsi';
import { allMeses, errorImpresion, ItemGenerico, printPDFv2 } from 'shared-tsi';

@Component({
  selector: 'app-md-imprimir',
  imports: [MdGenericoComponent, InputComponent],
  templateUrl: './md-imprimir.component.html'
})

export class MdImprimirComponent {

  private tipoCambioReportService = inject(TipoCambioReportService)

  private readonly recursos = inject(RecursosService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  title = 'Reporte de los tipos de cambio'

  padding = 'pb-2'
  wlabel = 100

  mesesList = allMeses
  monedasList: ItemGenerico[] = [
    { codigo: 'EUR', descri: 'EUROS' },
    { codigo: 'USD', descri: 'DÓLARES' }
  ]

  periodo = this.recursos.getPeriodoActual()
  mes = this.recursos.getMesActual()
  moneda = 'USD'

  imprimir() {
    if (!validaPeriodo(this.toast, this.periodo)) return

    const nombreMoneda = this.monedasList.find(m => m.codigo == this.moneda)?.descri

    this.tipoCambioReportService.printTipoCambioPDF(this.periodo, this.mes, this.moneda, nombreMoneda).subscribe({
      next: (res) => { printPDFv2(res) },
      error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
    })
  }
}
