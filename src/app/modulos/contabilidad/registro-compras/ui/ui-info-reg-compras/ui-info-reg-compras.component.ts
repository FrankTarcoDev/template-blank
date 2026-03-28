import { Component, computed, input, output } from '@angular/core';
import { MAPBGSITUACIONES, MAPSITUACIONES } from '@shared/utils/general/constantes-contabilidad';
import { allMesesObj } from 'shared-tsi';
import { BadgeComponent } from "ng-components-tsi";

@Component({
  selector: 'app-ui-info-reg-compras',
  imports: [BadgeComponent],
  template: `
    <div class="d-md-flex justify-content-between pe-lg-5">
            <div>
                <span class="fw-bold fs-6 d-inline-block" [style.min-width.px]="wlabel()">N° de asiento ({{asiento()}})</span>
                <app-badge [label]="mapNameSituac[situac()]" [color]="mapBgSituac[situac()]" [size]="12" />
            </div>
            <div class="d-flex flex-wrap align-items-center gap-2 ">
              <p class="fw-bold fs-7 py-0 my-0">{{text() ?? ''}} <span class="text-exito" [style.font-size.px]="size()" >Periodo {{periodo()}} - {{nameMes()}}</span> </p>
            @if (showButton()) {
              <button (click)="outButton.emit()" class="btn btn-info rounded-circle d-flex align-items-center justify-content-center" style="width: 30px; height: 30px;">
                <i class="fa fa-arrow-up"></i>
              </button>
            }
            </div>
        </div>
  `,
  styles: ``
})
export class UiInfoRegComprasComponent {
  mapNameSituac = MAPSITUACIONES
  mapBgSituac = MAPBGSITUACIONES

  wlabel = input<number>(100)
  asiento = input<number>(0)
  situac = input<number>(0)
  periodo = input<number>(2025)
  mes = input<number>(0)
  nameMes = computed(() => allMesesObj[this.mes()] ?? '')
  text = input<string>('Reg. Compra:')
  size = input<number>(14)
  showButton = input<boolean>(false)
  outButton = output<void>()
}
