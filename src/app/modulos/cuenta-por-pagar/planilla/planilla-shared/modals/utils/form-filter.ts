import { InputConfigFilterModalPlanillas } from "./input-config-documentos-cab-planillas";

export const inputsModalCxP: InputConfigFilterModalPlanillas[] = [
  { key: 'interlocutor', orden: 1, column: 1 },
  { key: 'tdocumento', orden: 2, column: 1 },
  { key: 'mediopago', orden: 3, column: 1 }
]

export const inputsModalCxP_MP: InputConfigFilterModalPlanillas[] = [
  { key: 'interlocutor', orden: 1, column: 1 },
  { key: 'tdocumento', orden: 2, column: 1 },
  { key: 'mediopago', orden: 3, column: 1 },
  { key: 'moneda', orden: 4, column: 1 },
  { key: 'fvencimiento', orden: 5, column: 1 },
  { key: 'nacionalidad', orden: 6, column: 1 }
]

export const inputsModalLote: InputConfigFilterModalPlanillas[] = [
  { key: 'periodo', orden: 1, column: 1 },
  { key: 'mes', orden: 2, column: 1 },
  { key: 'mediopago', orden: 3, column: 1 }
]

export const inputsModalCxC: InputConfigFilterModalPlanillas[] = [
  { key: 'interlocutor', orden: 1, column: 1 },
  { key: 'tdocumento', orden: 2, column: 1 },
  { key: 'moneda', orden: 3, column: 1 },
  { key: 'fvencimiento', orden: 4, column: 1 }
]

export const inputsModalOperacion: InputConfigFilterModalPlanillas[] = [
  { key: 'interlocutor', orden: 1, column: 1 },
  { key: 'tdocumento', orden: 2, column: 1 },
  { key: 'serie', orden: 3, column: 1 },
  { key: 'numero', orden: 4, column: 1 }
]

export const inputsModalAplicacion: InputConfigFilterModalPlanillas[] = [
  { key: 'interlocutor', orden: 1, column: 1 },
  { key: 'tdocumento', orden: 2, column: 1 },
  { key: 'mediopago', orden: 3, column: 1 }
]

export const FORMULARIO_CxP: any = inputsModalCxP
export const FORMULARIO_CxP_MP: any = inputsModalCxP_MP
export const FORMULARIO_LOTE: any = inputsModalLote
export const FORMULARIO_CxC: any = inputsModalCxC
export const FORMULARIO_APLICACION: any = inputsModalAplicacion

