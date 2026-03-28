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
      totdoc_clie_me, totdoc_clie_mn,
      totdoc_letras_me, totdoc_letras_mn,
      totdoc_cheques_me, totdoc_cheques_mn,
      totdoc_notaContables_me, totdoc_notaContables_mn
    } = data;
    const result: CalcularTotales[] = [
      { title: 'Total debe MN:', value: totdebe01, title2: 'Total por cobrar ME:', value2: totdoc_clie_me },
      { title: 'Total haber MN:', value: tothaber01, title2: 'Total por cobrar MN:', value2: totdoc_clie_mn },
      { title: 'Diferencia MN:', value: totdiferencia01, title2: 'Total letras ME:', value2: totdoc_letras_me },
      { title: 'Total debe ME:', value: totdebe02, title2: 'Total letras MN:', value2: totdoc_letras_mn },
      { title: 'Total haber ME:', value: tothaber02, title2: 'Total cheques ME:', value2: totdoc_cheques_me},
      { title: 'Diferencia ME:', value: totdiferencia02, title2: 'Total cheques MN:', value2: totdoc_cheques_mn},
      { title: '', value: null, title2: 'Total nota contable ME:', value2: totdoc_notaContables_me},
      { title: '', value: null, title2: 'Total nota contable MN:', value2: totdoc_notaContables_mn},
    ];
    dataCalculo.set(result);
    return;
  }

  const result: CalcularTotales[] = [
    { title: 'Total debe MN:', value: 0, title2: 'Total por cobrar ME:', value2: 0 },
    { title: 'Total haber MN:', value: 0, title2: 'Total por cobrar MN:', value2: 0 },
    { title: 'Diferencia MN:', value: 0, title2: 'Total letras ME:', value2: 0 },
    { title: 'Total debe ME:', value: 0, title2: 'Total letras MN:', value2: 0 },
    { title: 'Total haber ME:', value: 0, title2: 'Total cheques ME:', value2: 0},
    { title: 'Diferencia ME:', value: 0, title2: 'Total cheques MN:', value2: 0},
    { title: '', value: null, title2: 'Total nota contable ME:', value2: 0},
    { title: '', value: null, title2: 'Total nota contable MN:', value2: 0},
  ];
  dataCalculo.set(result);
}