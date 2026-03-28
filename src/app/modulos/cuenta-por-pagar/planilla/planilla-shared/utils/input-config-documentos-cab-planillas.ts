type InputKey =
  | 'libro'
  | 'periodo'
  | 'mes'
  | 'dia'
  | 'moneda'
  | 'concepto'

  | 'asient'
  | 'tipcam'
  | 'situac'
  | 'unidadnegocio'
  | 'flujocaja'
  | 'aprobacion'

export interface InputConfigDocumentosCabPlanillas {
  key: InputKey
  orden: number
  column: number
  disabled?: boolean
  aux?: string
}