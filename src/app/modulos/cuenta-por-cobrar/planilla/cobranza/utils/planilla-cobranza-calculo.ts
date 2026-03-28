import { WritableSignal } from '@angular/core';
import { CalcularTotales } from 'ng-components-tsi';

export function crearDataCalcularUtil(
  dataCalculo: WritableSignal<CalcularTotales[]>,
  data?: any
) {
  if (data) {
    const {
      totdebe01, tothaber01, totdiferencia01,
      totdebe02, tothaber02, totdiferencia02,
      totdeposito_me, totdeposito_mn,
      totdoc_clie_me, totdoc_clie_mn,
      totdoc_prov_me, totdoc_prov_mn
    } = data;
    const result: CalcularTotales[] = [
      { title: 'Total debe MN:', value: totdebe01, title2: 'Total depósito ME:', value2: totdeposito_me },
      { title: 'Total haber MN:', value: tothaber01, title2: 'Total depósito MN:', value2: totdeposito_mn },
      { title: 'Diferencia MN:', value: totdiferencia01, title2: 'Total por cobrar ME:', value2: totdoc_clie_me },
      { title: 'Total debe ME:', value: totdebe02, title2: 'Total por cobrar MN:', value2: totdoc_clie_mn },
      { title: 'Total haber ME:', value: tothaber02, title2: 'Total por pagar ME:', value2: totdoc_prov_me },
      { title: 'Diferencia ME:', value: totdiferencia02, title2: 'Total por pagar MN:', value2: totdoc_prov_mn },
    ];
    dataCalculo.set(result);
    return;
  }

  const result: CalcularTotales[] = [
    { title: 'Total debe MN:', value: 0, title2: 'Total depósito ME:', value2: 0 },
    { title: 'Total haber MN:', value: 0, title2: 'Total depósito MN:', value2: 0 },
    { title: 'Diferencia MN:', value: 0, title2: 'Total por cobrar ME:', value2: 0 },
    { title: 'Total debe ME:', value: 0, title2: 'Total por cobrar MN:', value2: 0 },
    { title: 'Total haber ME:', value: 0, title2: 'Total por pagar ME:', value2: 0 },
    { title: 'Diferencia ME:', value: 0, title2: 'Total por pagar MN:', value2: 0 },
  ];
  dataCalculo.set(result);
}