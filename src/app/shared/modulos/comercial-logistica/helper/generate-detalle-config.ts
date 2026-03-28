import { InventarioSesion } from "core-tsi";
import { applyHandlers } from "shared-tsi";

export const buildDetalleColumnConfig = (
  componentCtx: any, idForm: string, codmon?: string, addMaterial: boolean = false
) => {
  const form = componentCtx.sesion.getGrilla(idForm)
  if (form.length > 0) {
    componentCtx.tableHeader = form
  }
  if (addMaterial) {
    componentCtx.tableHeader.unshift({
      tipo: 'input-radio',
      caption: 'Mat',
      visible: true,
      width: 20
    })
  }
  const columnHandlers: Record<string, Partial<any>> = {
    tipinv: { tipo: 'list-select' },
    codart: { blur: componentCtx.onBlurArticulo, enter: componentCtx.onEnterArticulo, tipo: 'input' },
    desart: { clic: () => componentCtx.openAddItem() },
    etiqueta: { tipo: 'input-etiqueta', valida: false },
    acabado: { tipo: 'input' },
    combina: { tipo: 'input' },
    empalme: { tipo: 'input' },
    color: { tipo: 'input' },
    calidad: { tipo: 'input' },
    tara: { tipo: 'input' },
    nrocarrete: { tipo: 'input' },
    chasis: { tipo: 'input' },
    motor: { tipo: 'input' },
    codadd01: { tipo: 'input' },
    codadd02: { tipo: 'input' },
    lote: { tipo: 'input' },
    ancho: { tipo: 'input' },
    fvenci: { tipo: 'input-date' },
    cantid: { tipo: 'input-decimal', blur: componentCtx.onBlurCalcular, pipe: componentCtx.factores.pipeCantidad, valida: true, readonly: componentCtx.onValidaReadOnly },
    pesocalc: { tipo: 'input-decimal' },
    preuni: { tipo: 'input-decimal', blur: componentCtx.onBlurCalcular, pipe: componentCtx.factores.pipePrecio, valida: true, readonly: componentCtx.onValidaReadOnly, ...(codmon && { caption: `Precio (${codmon})` }) },
    pordes1: { tipo: 'input-decimal', blur: componentCtx.onBlurPorDes },
    pordes2: { tipo: 'input-decimal', blur: componentCtx.onBlurPorDes },
    pordes3: { tipo: 'input-decimal', blur: componentCtx.onBlurPorDes },
    pordes4: { tipo: 'input-decimal', blur: componentCtx.onBlurPorDes },
    mondescue: { tipo: 'input-decimal' },
    mondescueitem: { tipo: 'input-decimal' },
    costo: { tipo: 'input-decimal', valida: true },
    largo: { tipo: 'input-decimal', blur: componentCtx.changeLargo },
    piezas: { tipo: 'input-decimal', blur: componentCtx.changePieza },
    pieza: { tipo: 'input-decimal', blur: componentCtx.changePieza },
    tipcam: { tipo: 'input-decimal', pipe: '1.3-3', valida: true },
    total: { tipo: 'decimal' },
    stock: { tipo: 'stock' },
    tipafec: { tipo: 'input-afecto' },
    opronumdoc: { tipo: 'input' }
  }
  const inventarioCol = componentCtx.tableHeader.find(col => col.fieldname == 'tipinv')
  if (inventarioCol) {
    columnHandlers['tipinv'] = {
      lista: generarOpcionesInventario(
        componentCtx.sesion.getInventarios(),
        componentCtx.changeInventario.bind(componentCtx)
      ),
      tipo: 'list-select'
    }
  }
  applyHandlers(componentCtx.tableHeader, columnHandlers)
}

export const buildDetalleMaterialesColumnConfig = (
  componentCtx: any, idForm: string
) => {
  const form = componentCtx.sesion.getGrilla(idForm)
  if (form.length > 0) {
    componentCtx.tableHeaderMateriales = form
  }
  const columnHandlers: Record<string, Partial<any>> = {
    tipinv: { tipo: 'list-select' },
    codart: { blur: componentCtx.onBlurArticuloMaterial, enter: componentCtx.onEnterArticuloMaterial, tipo: 'input' },
    desart: { clic: () => componentCtx.openAddMaterial() },
    stock: { tipo: 'stock' },
    codalm: { tipo: 'input-number' },
    largo: { tipo: 'input-decimal', blur: componentCtx.changeLargoMaterial },
    piezas: { tipo: 'input-decimal', blur: componentCtx.changePiezaMaterial },
    cantid: { tipo: 'input-decimal', pipe: componentCtx.factores.pipeCantidad, valida: true },
    preuni: { tipo: 'input-decimal', pipe: componentCtx.factores.pipePrecio, valida: true },
    pedido: { tipo: 'decimal' },
    fstock: { tipo: 'fecha' },
    fstockref: { tipo: 'fecha' }
  }
  const inventarioCol = componentCtx.tableHeaderMateriales.find(col => col.fieldname == 'tipinv')
  if (inventarioCol) {
    columnHandlers['tipinv'] = {
      lista: generarOpcionesInventario(
        componentCtx.sesion.getInventarios(),
        componentCtx.changeInventarioMaterial.bind(componentCtx)
      ),
      tipo: 'list-select'
    }
  }
  applyHandlers(componentCtx.tableHeaderMateriales, columnHandlers)
}

function generarOpcionesInventario(
  inventarios: InventarioSesion[],
  accion: (row: any, tipinv: number) => void
): any[] {
  return inventarios.map((da) => ({
    text: `${da.tipinv} - ${da.dtipinv}`,
    codigo: da.tipinv,
    descri: da.dtipinv,
    action: (row: any) => accion(row, da.tipinv)
  }))
}

export const buildDetallePercepcionColumnConfig = (
  componentCtx: any
) => {
  const columnHandlers: Record<string, Partial<any>> = {
    pago: {
      tipo: 'input-decimal', blur: componentCtx.onBlurCalcular
    }
  }
  applyHandlers(componentCtx.tableHeader, columnHandlers)
}