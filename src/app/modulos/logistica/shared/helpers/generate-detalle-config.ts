import { applyHandlers } from "shared-tsi";

export const buildDetalleCostoColumnConfig = (componentCtx: any, idForm: string) => {
  const form = componentCtx.sesion.getGrilla(idForm)
  if (form.length > 0) {
    componentCtx.tableHeader = form
  }
  const columnHandlers: Record<string, Partial<any>> = {
    preuni: { tipo: 'input-decimal' },
    largo: { tipo: 'decimal' },
    piezas: { tipo: 'decimal' },
    cantid: { tipo: 'decimal' },
    tipcam: { tipo: 'decimal' },
    importe: { tipo: 'decimal' },
    importe_bruto: { tipo: 'decimal' },
    costot01: { tipo: 'decimal' },
    costot02: { tipo: 'decimal' }
  }
  applyHandlers(componentCtx.tableHeader, columnHandlers)
}