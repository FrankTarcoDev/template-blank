import { CalcularTotales } from "@shared/models/comercial-logistica/models-comercial-logistica.model";
import { mostrarValor } from "shared-tsi";

export function generarDataCalcular(moneda: string, tipcam: number, data?: any, generaPercepcion?: boolean, codperce?: string, showPeso: boolean = true, recargoConsumo?: boolean, baseDataCalcular?: CalcularTotales[]): CalcularTotales[] {
  const monedaParam = moneda ?? 'PEN'
  const monPercep = mostrarValor(data, 'monpercep')
  const importe = mostrarValor(data, 'preven')
  const importeSoles = monedaParam != 'PEN' ? importe * tipcam : 0

  const importeTotalTooltip = monedaParam == 'USD' ?
    `S/. ${importeSoles.toFixed(2)}` : null

  const baseData: CalcularTotales[] = [
    ...(showPeso ? [{ title: 'Total peso', simbolo: 'Kg', value: 0 }] : []),
    { title: 'Total exonerado', value: mostrarValor(data, 'monexo') },
    { title: 'Total inafecto', value: mostrarValor(data, 'monina') },
    { title: 'Descuentos', value: mostrarValor(data, 'descue') },
    { title: 'Valor venta', value: mostrarValor(data, 'monafe') },
    { title: 'I.S.C.', value: mostrarValor(data, 'monisc') },
    { title: 'I.G.V', value: mostrarValor(data, 'monigv') },
    { title: 'Otros cargos', value: mostrarValor(data, 'monotr') },
    { title: 'Importe total', value: importe, tooltip: importeTotalTooltip }
  ]
  if (baseDataCalcular) {
    baseDataCalcular = crearBaseData(baseDataCalcular, data, importe, importeTotalTooltip, recargoConsumo)
  }

  const percepcionData: CalcularTotales[] = (generaPercepcion && codperce) ? [{
    title: `Percepción (${mostrarValor(data, 'porpercep')}%)`,
    value: monPercep
  }, { title: 'Monto a pagar', value: monPercep ? monPercep + importe : 0 }] : []

  const finalData: CalcularTotales[] = [
    ...(baseDataCalcular ?? baseData),
    ...percepcionData
  ]
  return finalData
}

export function generarDataCalcularSimple(moneda: string, tipcam: number, data?: any): CalcularTotales[] {
  const monedaParam = moneda ?? 'PEN'
  const importe = mostrarValor(data, 'preven')
  const importeSoles = monedaParam != 'PEN' ? importe * tipcam : 0

  const importeTotalTooltip = monedaParam == 'USD' ?
    `S/. ${importeSoles.toFixed(2)}` : null

  const baseData: CalcularTotales[] = [
    { title: 'Cantidad total', value: mostrarValor(data, 'totcan'), showSimbolo: false },
    { title: 'Total venta', value: importe, tooltip: importeTotalTooltip }
  ]
  const finalData: CalcularTotales[] = [...(baseData)]
  return finalData
}

function crearBaseData(
  config: CalcularTotales[],
  data: any,
  importe: number,
  tooltip: string | null,
  recargoConsumo: boolean
): CalcularTotales[] {
  return config.map(cfg => {
    if (cfg.fixedValue !== undefined) {
      return { title: cfg.title, key: cfg.key, simbolo: cfg.simbolo, value: cfg.fixedValue };
    }
    if (cfg.isImporteTotal) {
      return { title: cfg.title, key: cfg.key, value: importe, tooltip, hasRedondeo: cfg.hasRedondeo };
    }
    return { title: cfg.title, key: cfg.key, value: mostrarValor(data, cfg.key) };
  }).filter(item => {
    if (item.key == 'monrac' && !recargoConsumo) return false
    return true
  })
}

export function cleanDataCalcular(dataCalcular: CalcularTotales[]): CalcularTotales[] {
  return dataCalcular.map(item => ({ ...item, value: 0 }))
}