import { DatePipe } from '@angular/common';
import { Component, input, model } from '@angular/core';
import { InputComponent } from "ng-components-tsi";
import { allMesesObj } from 'shared-tsi';

@Component({
  selector: 'app-ui-header-aprobacion',
  imports: [InputComponent,DatePipe],
  templateUrl: './ui-header-aprobacion.component.html',
  styles: ``
})
export class UiHeaderAprobacionComponent {

  sender = input<any>({})
  comentario = model<string>('')
  padding = 'pb-1'
  wlabel = 160
  allMeses = allMesesObj

}
