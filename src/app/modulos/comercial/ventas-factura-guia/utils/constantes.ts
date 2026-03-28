import { CalcularTotales } from "@shared/models/comercial-logistica/models-comercial-logistica.model";

export const tipodocMap: { [key: number]: string } = {
      1: 'factura',
      3: 'boleta',
      7: 'nota-credito',
      8: 'nota-debito'
}

export const baseDataCalcularComprobanteVenta: CalcularTotales[] = [
  { title: 'Total exonerado' , key: 'monexo'},
  { title: 'Total inafecto' , key: 'monina'},
  { title: 'Total bruto' , key: 'totbru'},
  { title: 'Descuentos' , key: 'descue'},
  { title: 'Descuento global' , key: 'desesp'},
  { title: 'Valor venta' , key: 'monafe'},
  { title: 'I.S.C.' , key: 'monisc'},
  { title: 'I.G.V' , key: 'monigv'},
  { title: 'Recargo al consumo' , key: 'monrac'},
  { title: 'Importe total' , key: 'preven' , isImporteTotal: true, hasRedondeo: true }
];

export const nombreDocumentoMap: { [key: number]: string } = {
  1: 'Factura',
  3: 'Boleta',
  7: 'Nota de Crédito',
  8: 'Nota de Débito'
}