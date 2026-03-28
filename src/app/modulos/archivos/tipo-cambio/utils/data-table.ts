import { TableData } from "ng-components-tsi";

export const datatableTipoCambio: TableData[] = [
  { caption: 'Fecha', fieldname: 'fecha', tipo: 'fecha', swmobile: true },
  { caption: 'ID', fieldname: 'moneda', tipo: 'text-center' },
  { caption: 'Moneda', fieldname: 'desmon', tipo: 'text-center', swmobile: true },
  { caption: 'Compra', fieldname: 'compra', tipo: 'decimal', decimales: 3, swmobile: true },
  { caption: 'Venta', fieldname: 'venta', tipo: 'decimal', decimales: 3, swmobile: true },
  { caption: 'F.Compra', fieldname: 'fcompra', tipo: 'decimal', decimales: 3, swmobile: true },
  { caption: 'F.Venta', fieldname: 'fventa', tipo: 'decimal', decimales: 3, swmobile: true }
]