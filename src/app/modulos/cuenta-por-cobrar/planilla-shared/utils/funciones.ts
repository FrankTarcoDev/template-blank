import { CalcularTotales } from 'ng-components-tsi';
import { formatFloat } from 'shared-tsi';

export function calcularImportesYTipoCambio(
  importe: number,
  moneda: string,
  tipcam: number,
): {
  importeMN: number;
  importeME: number;
  tipcamMN: number;
  tipcamME: number;
} {
  let importeMN = 1 * importe;
  let importeME = importe / formatFloat(tipcam, 3);
  let tipcamMN = 1;
  let tipcamME = 1 / formatFloat(tipcam, 3);

  if (moneda != 'PEN') {
    importeMN = importe * formatFloat(tipcam, 3);
    importeME = 1 * importe;
    tipcamMN = formatFloat(tipcam, 3);
    tipcamME = 1;
  }

  return { importeMN, importeME, tipcamMN, tipcamME };
}
export function mapToCalcularTotales<T extends Record<string, any>>(
  data: T | undefined,
  structure: readonly (readonly [string, keyof T, string, keyof T])[]
): CalcularTotales[] {

  const d = data ?? {} as T;

  return structure.map(([title, key1, title2, key2]) => ({
    title,
    value: d[key1] ?? 0,
    title2,
    value2: d[key2] ?? 0
  }));
}
export function addIndexField<T>(
  lista: T[],
  fieldName: string = 'item'
): (T & Record<string, number>)[] {
  return lista.map((element, index) => ({
    ...element,
    [fieldName]: index + 1
  }))
}