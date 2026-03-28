type InputKey =
| 'interlocutor'
| 'tdocumento'
| 'mediopago'
| 'fvencimiento'
| 'moneda'
| 'nacionalidad'
| 'periodo'
| 'mes'
| 'serie'
| 'numero'

export interface InputConfigFilterModalPlanillas {
  key: InputKey
  orden: number
  column: number
  disabled?: boolean
  aux?: string
}