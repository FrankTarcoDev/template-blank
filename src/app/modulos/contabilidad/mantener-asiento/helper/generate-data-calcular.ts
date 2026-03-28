import { CalcularTotales } from "ng-components-tsi"
import { mostrarValor } from "shared-tsi"

export function generarDataCalcularAsiento(data?: any): CalcularTotales[] {

  return [
    { title: 'Debe MN', value: mostrarValor(data, 'debe01'), title2: 'Debe ME', value2: mostrarValor(data, 'debe02') },
    { title: 'Haber MN', value: mostrarValor(data, 'haber01'), title2: 'Haber ME', value2: mostrarValor(data, 'haber02') },
    { title: 'Diferencia MN', value: mostrarValor(data, 'diferencia01'), title2: 'Diferencia ME', value2: mostrarValor(data, 'diferencia02') }

  ]

}