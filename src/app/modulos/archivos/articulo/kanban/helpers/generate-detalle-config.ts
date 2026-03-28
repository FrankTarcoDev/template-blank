import { applyHandlers } from 'shared-tsi'

export const buildDetalleKanbanColumnConfig = (componentCtx: any) => {
  const saveDetalle = (row: any) => {
    const { codkan, deskan, tipinv, codalm, codart, desart, cantidmin, cantidmax, swacti } = row
    componentCtx.handleSaveDetalle({
      codkan,
      deskan,
      tipinv,
      codalm,
      codart,
      desart,
      cantidmax: cantidmax,
      cantidmin: cantidmin,
      swacti: swacti ? 'S' : 'N'
    }, true)
  }

  const validateCantidades = (row: any): boolean => {
    const max = Number(row.cantidmax ?? 0)
    const min = Number(row.cantidmin ?? 0)
    if (max == 0 && min == 0) {
      componentCtx.toast?.warning('Advertencia', 'Stock mínimo y óptimo no pueden ser 0.')
      return false
    }
    if (max < min) {
      componentCtx.toast?.warning('Advertencia', `Stock óptimo (${max}) es menor que mínimo (${min})`)
      return false
    }
    return true
  }

  const columnHandlers: Record<string, Partial<any>> = {
    codart: { tipo: 'input', blur: componentCtx.onBlurArticulo, enter: componentCtx.onEnterArticulo },
    desart: { clic: (row: any) => componentCtx.openAddItem(row) },
    swacti: {
      disabled: (row: any) => {
        const stockOpt = Number(row.cantidmax ?? 0)
        const stockMin = Number(row.cantidmin ?? 0)
        return !(stockOpt > stockMin && stockOpt > 0 && stockMin > 0)
      },
      change: (row: any) => saveDetalle(row)
    },
    cantidmax: { tipo: 'input-decimal', blur: (row: any) => { if (validateCantidades(row)) saveDetalle(row) } },
    cantidmin: { tipo: 'input-decimal', blur: (row: any) => { if (validateCantidades(row)) saveDetalle(row) } },
  }
  applyHandlers(componentCtx.tableHeaderDetalle, columnHandlers)
}