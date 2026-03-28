type InputKey =
  | 'situacion'
  | 'periodo'
  | 'femisi'
  | 'tipcam'
  | 'igv'
  | 'incigv'
  | 'docpadre'

  | 'id'
  | 'motivo'
  | 'serie'
  | 'cliente'
  | 'proveedor'
  | 'dident'
  | 'retenpercep'
  | 'razonc'
  | 'direccompra'
  | 'direcgeneral'
  | 'entrega'
  | 'contac'
  | 'email'
  | 'moneda'
  | 'refere'
  | 'tipocompra'
  | 'condipag'
  | 'vendedor'
  | 'lugarentrega'
  | 'area'
  | 'almdefecto'
  | 'almdestino'
  | 'tipinv'
  | 'ordencompra'
  | 'factura'
  | 'guiaremision'
  | 'fecfactura'
  | 'contenedor'
  | 'observ'
  | 'comentario'
  | 'numint'

export interface InputConfigDocumentosCabLogistica {
  key: InputKey
  orden: number
  column: number
  disabled?: boolean
  aux?: string
}