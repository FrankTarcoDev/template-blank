import { Component, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { CalcularTotales } from 'ng-components-tsi';
import { cleanNumber } from 'shared-tsi';

@Component({
  selector: 'app-montos-calcular-cxc',
  imports: [DecimalPipe],
  templateUrl: './montos-calcular-cxc.component.html',
  styleUrl: './montos-calcular-cxc.component.scss'
})
export class MontosCalcularCxcComponent {

  data = input<CalcularTotales[]>([])
  sizeFont = input<number>()
  cleanNumber = cleanNumber

}
