import { TableData } from "ng-components-tsi"

export const datatableDocumentoPadreFacturacion: TableData[] = [
  { caption: '', fieldname: '', tipo: 'radio-input', event: true },
  { caption: '#Interno', fieldname: 'numint' },
  { caption: 'Serie', fieldname: 'serie' },
  { caption: 'Número', fieldname: 'numero' },
  { caption: 'Motivo', fieldname: 'desmot' },
  { caption: 'C. Pago', fieldname: 'despagven' },
  { caption: 'Situación', fieldname: 'situacDesc' },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
  { caption: 'Moneda', fieldname: 'moneda' },
  { caption: 'Importe', fieldname: 'importe', tipo: 'decimal' },
  { caption: 'Cliente', fieldname: 'codcli' },
  { caption: 'Razón social', fieldname: 'razonc' }
]

export const datatableDocumentoPadreNotaCredito: TableData[] = [
  { caption: '', fieldname: '', tipo: 'radio-input', event: true },
  { caption: '#Interno', fieldname: 'numint' },
  { caption: 'Serie', fieldname: 'serie' },
  { caption: 'Número', fieldname: 'numero' },
  { caption: 'Motivo', fieldname: 'desmot' },
  { caption: 'C. Pago', fieldname: 'condicionpago' },
  { caption: 'Situación', fieldname: 'situacNombre' },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
  { caption: 'Moneda', fieldname: 'moneda' },
  { caption: 'Importe', fieldname: 'importe', tipo: 'decimal' },
  { caption: 'Cliente', fieldname: 'codcli' },
  { caption: 'Razón social', fieldname: 'razonsocial' }
]


export const datatableDocumentoPadreCotizacion: TableData[] = [
  { caption: '#Interno', fieldname: 'numint' },
  { caption: 'Situación', fieldname: 'situacdesc' },
  { caption: 'C. Pago', fieldname: 'despagven' },
  { caption: 'Comprobante', fieldname: 'comprobante' },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
  { caption: 'Moneda', fieldname: 'tipmon' },
  { caption: 'Importe', fieldname: 'preven', tipo: 'decimal' },
  { caption: 'Cliente', fieldname: 'codcli' },
  { caption: 'Razón social', fieldname: 'razonc' }
]

export const datatableDocumentoPadreOrdenPedido: TableData[] = [
  { caption: '#Interno', fieldname: 'numint' },
  { caption: 'Situación', fieldname: 'situac', tipo: 'cell-render' },
  { caption: 'C. Pago', fieldname: 'despagven' },
  { caption: 'Comprobante', fieldname: 'comprobante' },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
  { caption: 'Moneda', fieldname: 'tipmon' },
  { caption: 'Importe', fieldname: 'preven', tipo: 'decimal' },
  { caption: 'Cliente', fieldname: 'codcli' },
  { caption: 'Razón social', fieldname: 'razonc' }
]

export const datatableDocumentoPadreGuiaRemision: TableData[] = [
  { caption: '#Interno', fieldname: 'numint' },
  { caption: 'Situación', fieldname: 'situacnombre' },
  { caption: 'C. Pago', fieldname: 'condicionpago' },
  { caption: 'Comprobante', fieldname: 'comprobante' },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
  { caption: 'Moneda', fieldname: 'moneda' },
  { caption: 'Importe', fieldname: 'importe', tipo: 'decimal' },
  { caption: 'Cliente', fieldname: 'codcli' },
  { caption: 'Razón social', fieldname: 'razonsocial' }
]

export const datatableDocumentoPadreGuiaInterna: TableData[] = [
  { caption: '', fieldname: '', tipo: 'radio-input', event: true },
  { caption: '#Interno', fieldname: 'numint' },
  { caption: 'Situación', fieldname: 'situacNombre' },
  { caption: 'C. Pago', fieldname: 'condicionpago' },
  { caption: 'Comprobante', fieldname: 'comprobante' },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
  { caption: 'Moneda', fieldname: 'moneda' },
  { caption: 'Importe', fieldname: 'preven', tipo: 'decimal' },
  { caption: 'Cliente', fieldname: 'codcli' },
  { caption: 'Razón social', fieldname: 'razonsocial' }
]

export const datatableDocumentoPadreOrdCompra: TableData[] = [
  { caption: '', fieldname: '', tipo: 'radio-input', event: true },
  { caption: '#Interno', fieldname: 'numint' },
  { caption: 'Situación', fieldname: 'situacdesc' },
  { caption: 'Comprobante', fieldname: 'comprobante' },
  { caption: 'Razón social', fieldname: 'razonc' },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
  { caption: 'Sucursal', fieldname: 'sucursal' },
  { caption: 'Área', fieldname: 'desarea' },
  { caption: 'Moneda', fieldname: 'tipmon' },
  { caption: 'Precio venta', fieldname: 'preven', tipo: 'decimal' },
  { caption: 'Motivo', fieldname: 'desmot' }
]

export const datatableDocumentoPadreReqCompra: TableData[] = [
  { caption: '#Interno', fieldname: 'numint' },
  { caption: 'Situación', fieldname: 'situacdesc' },
  { caption: 'Comprobante', fieldname: 'comprobante' },
  { caption: 'Razón social', fieldname: 'razonc' },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
  { caption: 'Motivo', fieldname: 'desmot' },
  { caption: 'Área', fieldname: 'desarea' },
  { caption: 'Moneda', fieldname: 'tipmon' },
  { caption: 'Precio venta', fieldname: 'preven', tipo: 'decimal' }
]

export const datatableDocumentoPadrePedidoMateriales: TableData[] = [
  { caption: '', fieldname: '', tipo: 'radio-input', event: true },
  { caption: '#Interno', fieldname: 'numint' },
  { caption: 'Situación', fieldname: 'situac', tipo: 'cell-render' },
  { caption: 'C. Pago', fieldname: 'despagven' },
  { caption: 'Comprobante', fieldname: 'comprobante' },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
  { caption: 'Moneda', fieldname: 'tipmon' },
  { caption: 'Importe', fieldname: 'preven', tipo: 'decimal' },
  { caption: 'Cliente', fieldname: 'codcli' },
  { caption: 'Razón social', fieldname: 'razonc' }
]

export const datatableDocumentoOrigen: TableData[] = [
  { caption: '', fieldname: '', tipo: 'radio-input', event: true },
  { caption: '#Interno', fieldname: 'numint' },
  { caption: 'Serie', fieldname: 'series' },
  { caption: 'Número', fieldname: 'numdoc' },
  { caption: 'C. Pago', fieldname: 'descodcpag' },
  { caption: 'Cliente', fieldname: 'codcli' },
  { caption: 'Razón social', fieldname: 'razonc' },
  { caption: 'Situación', fieldname: 'dessituac' },
  { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
  { caption: 'Moneda', fieldname: 'tipmon' },
  { caption: 'Importe', fieldname: 'preven', tipo: 'decimal' }
]