import { Component, computed, inject, input } from '@angular/core';
import { RecursosService } from '@shared/data-access/recursos.service';
import { allMeses } from 'shared-tsi';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { InputComponent, ButtonComponent} from "ng-components-tsi";
import { ReporteRetencionStrategy } from './factory/reporte-retencion.strategy';

export class ConfigReporteRetencionGenerico {
  showMes?: boolean;
  showRangoMeses?:boolean
  showProveedor?:boolean
  showDownload?:boolean
}

@Component({
  selector: 'app-reportes-retencion-generico',
  imports: [DobleInputBuscarComponent, InputComponent, ButtonComponent],
  templateUrl: './reportes-retencion-generico.component.html',
  styles: ``
})
export default class ReportesRetencionGenericoComponent {

  private factory = inject(ReporteRetencionStrategy)
  order = input<number>()

  strategy = computed(() => this.factory.get(this.order()))

  wlabel = 100
  padding = 'pb-1'

  lstMeses = allMeses

  print = () => this.strategy().print()

  download = () => this.strategy().download?.()

}
