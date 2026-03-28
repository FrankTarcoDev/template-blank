import { applyHandlers } from "shared-tsi"

export const buildDetalleManualDatosColumnConfig = (componentCtx: any, idForm: string) => {
  const form = componentCtx.sesion.getGrilla(idForm)
  if (form.length > 0) {
    componentCtx.tableHeader = form
  }
  const columnHandlers: Record<string, Partial<any>> = {
    etiqueta: { tipo: 'input' },
    preuni: { tipo: 'input-decimal' },
    largo: { tipo: 'input-decimal', blur: componentCtx.changeLargo },
    piezas: { tipo: 'input-decimal', blur: componentCtx.changePieza },
    cantid: { tipo: 'input-decimal' },
    tipcam: { tipo: 'decimal' },
    importe: { tipo: 'decimal' },
    importe_bruto: { tipo: 'decimal' },
    costot01: { tipo: 'decimal' },
    costot02: { tipo: 'decimal' },
    opronumdoc: { tipo: 'input' }
  }
  applyHandlers(componentCtx.tableHeader, columnHandlers)
}