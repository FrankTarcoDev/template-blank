

import { FORMULARIO_PLANILLA_PAGOS_DOC } from "@cuentas-pagar/planilla/planilla-pago/utils/form-registro"
import { keyCxp } from "./constantes"
import { InputConfigDocumentosCabPlanillas } from "./input-config-documentos-cab-planillas"
import { FORMULARIO_CANJES_REFINANCIACIONES } from "@cuentas-pagar/planilla/planilla-canjes-refinanciaciones/utils/form-registro"
import { FORMULARIO_DOCUMENTO_VARIOS, FORMULARIO_DOCUMENTO_VARIOS_CARGOS_ABONOS } from "@cuentas-pagar/planilla/planilla-documentos-varios/utils/form-registro"

export interface InputConfigCabPlanilla {
  first?: InputConfigDocumentosCabPlanillas[],
  last?: InputConfigDocumentosCabPlanillas[],
  head?: InputConfigDocumentosCabPlanillas[]
}

export const configInputsPlanilla = {
  [keyCxp.PLANILLA_PAGO]: FORMULARIO_PLANILLA_PAGOS_DOC,
  [keyCxp.PLANILLA_CANJES]: FORMULARIO_CANJES_REFINANCIACIONES,
  [keyCxp.PLANILLA_DOC_VARIOS]: FORMULARIO_DOCUMENTO_VARIOS,
  [keyCxp.PLANILLA_DOC_VARIOS_CARGOS_ABONOS]: FORMULARIO_DOCUMENTO_VARIOS_CARGOS_ABONOS,
  [keyCxp.PLANILLA_PROVISION_OBLIGACIONES]: FORMULARIO_PLANILLA_PAGOS_DOC
}