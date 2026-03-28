

import { keyCxp } from "./constantes"
import { FORMULARIO_APLICACION, FORMULARIO_CxC, FORMULARIO_CxP, FORMULARIO_CxP_MP, FORMULARIO_LOTE } from "./form-filter"

export const configInputsModalPlanillas = {
  [keyCxp.MODAL_CxP]: FORMULARIO_CxP,
  [keyCxp.MODAL_CxP_MP]: FORMULARIO_CxP_MP,
  [keyCxp.MODAL_LOTE]: FORMULARIO_LOTE,
  [keyCxp.MODAL_CxC]: FORMULARIO_CxC,

  [keyCxp.MODAL_APLICACION]: FORMULARIO_APLICACION
}