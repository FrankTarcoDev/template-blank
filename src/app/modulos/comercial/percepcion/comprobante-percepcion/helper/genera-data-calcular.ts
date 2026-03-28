import { CalcularTotales } from "@shared/models/comercial-logistica/models-comercial-logistica.model";
import { mostrarValor } from "shared-tsi";

export function generarDataCalcularComprobantePercepcion(data: any): CalcularTotales[] {
  const baseData: CalcularTotales[] = [
    { title: 'Total percepción', value: mostrarValor(data, 'total_percepciones') }
  ]
  return baseData
}