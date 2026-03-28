import { InputConfigCabPlanilla } from "@cuentas-pagar/planilla/planilla-shared/utils/configuracion-planilas"
import { InputConfigDocumentosCabPlanillas } from "@cuentas-pagar/planilla/planilla-shared/utils/input-config-documentos-cab-planillas"

export const inputsPlanillaPagosFirst: InputConfigDocumentosCabPlanillas[] = [
  { key: 'libro', orden: 1, column: 1 },
  { key: 'periodo', orden: 2, column: 1 },
  { key: 'mes', orden: 3, column: 1 },
  { key: 'dia', orden: 4, column: 1 },
  { key: 'moneda', orden: 5, column: 1 },
  { key: 'concepto', orden: 6, column: 1 }
]

export const inputsPlanillaPagosLast: InputConfigDocumentosCabPlanillas[] = [
  { key: 'asient', orden: 1, column: 2 },
  { key: 'situac', orden: 2, column: 2 },
  { key: 'tipcam', orden: 3, column: 2 },
  { key: 'unidadnegocio', orden: 4, column: 2 },
  { key: 'flujocaja', orden: 5, column: 2 },
  { key: 'aprobacion', orden: 6, column: 2 }
]

export const FORMULARIO_PLANILLA_PAGOS_DOC: InputConfigCabPlanilla = { 'first': inputsPlanillaPagosFirst, 'last': inputsPlanillaPagosLast }