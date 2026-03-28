import { Component, inject, input } from '@angular/core';
import { RecursosService } from '@shared/data-access/recursos.service';
import { LISTA_MODO_REPORTE, LISTA_MODO_REPORTE_MENSUAL } from '@shared/utils/reportes/constantes';
import { HeaderComponent, InputComponent, CheckBoxComponent, ListOptionComponent, DropdownOption, DropdownMenuComponent, AlertaComponent } from "ng-components-tsi";
import { DescargasReportesContabilidadService } from '../../shared/descargas-reportes-contabilidad.service';

@Component({
  selector: 'app-tabulado-ganancia-perdida',
  imports: [HeaderComponent, InputComponent, CheckBoxComponent, ListOptionComponent, DropdownMenuComponent, AlertaComponent],
  templateUrl: './tabulado-ganancia-perdida.component.html',
  styles: ``
})
export default class TabuladoGananciaPerdidaComponent {

  private recursos = inject(RecursosService)
  private descargas = inject(DescargasReportesContabilidadService)

  wlabel = 60
  padding = 'pb-1'

  textAlerta = `Este reporte necesita una configuración por cada rotulo mostrado, esto se realiza en
  <b>Contabilidad > Soporte > Estado de Resultados ( Solo se configuran las cuentas de Tipo D )</b>`

  periodo: number = this.recursos.getPeriodoActual()
  check: boolean = false
  title = input<string>('')

  modo: number = 1
  lstModoReporte = LISTA_MODO_REPORTE_MENSUAL

  opcionesDropdown(): DropdownOption[] {
    return [
      { text: 'Formato por función', icon: 'descargar', action: () => this.mapDownload[1]() },
      { text: 'Formato por proyecto', icon: 'descargar', action: () => this.mapDownload[2]() },
      { text: 'Formato por referencia contable', icon: 'descargar', action: () => this.mapDownload[3]() }
    ]
  }

  getDescriModo = () => this.lstModoReporte.find(item => item.codigo == this.modo)?.descri || ''

  private mapDownload = {
    1: () => this.descargas.downloadGananciaPerdidaFuncion(this.periodo, this.check,this.modo, this.getDescriModo()),
    2: () => this.descargas.downloadGananciaPerdidaProyecto(this.periodo, this.check,this.modo, this.getDescriModo()),
    3: () => this.descargas.downloadGananciaPerdidaReferenciaContable(this.periodo, this.check,this.modo, this.getDescriModo()),
  }
}
