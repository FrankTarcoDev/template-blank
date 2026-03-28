export function calcularDH(moneda: string, diferencia01:number, diferencia02:number): 'D' | 'H'{
  if (moneda == 'PEN') return diferencia01 > 0 ? 'H' : 'D';
  if (moneda === 'USD') return diferencia02 > 0 ? 'H' : 'D';
  return 'D';
}
