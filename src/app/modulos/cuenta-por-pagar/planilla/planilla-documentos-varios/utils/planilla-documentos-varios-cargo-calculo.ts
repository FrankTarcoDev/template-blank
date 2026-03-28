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
      totdocumentos_me, totdocumentos_mn,
      totoperaciones_me, totoperaciones_mn
    } = data;
    const result: CalcularTotales[] = [
      { title: 'Total debe MN:', value: totdebe01, title2: 'Total documentos  ME:', value2: totdocumentos_me },
      { title: 'Total haber MN:', value: tothaber01, title2: 'Total documentos  MN:', value2: totdocumentos_mn },
      { title: 'Diferencia MN:', value: totdiferencia01, title2: 'Total por cargos ME:', value2: totoperaciones_me },
      { title: 'Total debe ME:', value: totdebe02, title2: 'Total por cargos MN:', value2: totoperaciones_mn },
      { title: 'Total haber ME:', value: tothaber02},
      { title: 'Diferencia ME:', value: totdiferencia02},
    ];
    dataCalculo.set(result);
    return;
  }

  const result: CalcularTotales[] = [
    { title: 'Total debe MN:', value: 0, title2: 'Total documentos ME:', value2: 0 },
    { title: 'Total haber MN:', value: 0, title2: 'Total documentos MN:', value2: 0 },
    { title: 'Diferencia MN:', value: 0, title2: 'Total por cargos ME:', value2: 0 },
    { title: 'Total debe ME:', value: 0, title2: 'Total por cargos MN:', value2: 0 },
    { title: 'Total haber ME:', value: 0},
    { title: 'Diferencia ME:', value: 0},
  ];
  dataCalculo.set(result);
}