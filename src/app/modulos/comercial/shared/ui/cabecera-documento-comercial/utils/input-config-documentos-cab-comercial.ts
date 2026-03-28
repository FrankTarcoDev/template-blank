type InputKey =
  | 'motivo'
  | 'serie'
  | 'cliente'
  | 'dident'
  | 'razonc'
  | 'direc'
  | 'trans1'
  | 'transcombi'
  | 'trans2'
  | 'pentre'
  | 'contac'
  | 'email'
  | 'validez'
  | 'fentreg'
  | 'moneda'
  | 'refere'
  | 'enviar'
  | 'emailcombi'
  | 'vendedor'
  | 'condipag'
  | 'observ'
  | 'comentario'
  | 'comprobante'
  | 'comprapedido'
  | 'cobrador'
  | 'femisi'
  | 'tipcam'
  | 'igv'
  | 'incigv'
  | 'monedahead'
  | 'vendedorhead'
  | 'docpadre'
  | 'correlativo'
  | 'comproselect'
  | 'vehiculo'
  | 'partida'
  | 'almdestino'
  | 'factura'
  | 'fecFactura'
  | 'inputdidentcompro'
  | 'proyec'
  | 'hrordpedido'
  | 'correlativo'
  | 'hrordpedido'


export interface InputConfigDocumentosCabComercial {
  key: InputKey
  orden: number
  column: number
  disabled?: boolean
  aux?: string
  label?: string
}