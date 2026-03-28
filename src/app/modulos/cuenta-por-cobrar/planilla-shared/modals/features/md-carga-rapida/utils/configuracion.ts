import { PlanillaBancoTipo } from "@cuentas-cobrar/planilla-bancos/utils/constantes";
import { CONFIG_BANCOS, CONFIG_BANCOS_INTERLOCUTOR, CONFIG_EXTORNO_COBRANZA, CONFIG_EXTORNO_COBRANZA_CXP } from "./constantes";
import { keyDetalle } from "@cuentas-cobrar/planilla-shared/ui/utils/constantes";

export const fieldConfigCargaRapida = {
  [keyDetalle.CXC]: CONFIG_EXTORNO_COBRANZA,
  [keyDetalle.CXP]: CONFIG_EXTORNO_COBRANZA_CXP,
  [keyDetalle.DOC_BANCO_VARIOS]:CONFIG_BANCOS_INTERLOCUTOR,
  [keyDetalle.DOC_BANCO]: CONFIG_BANCOS,
  [keyDetalle.DOC_RENOVACION]: CONFIG_BANCOS_INTERLOCUTOR
};

export const operacionConfig = {
  [PlanillaBancoTipo.ENVIO_DOCUMENTOS]: { operac: '0', tippla: '118', hasMoneda: true },
  [PlanillaBancoTipo.INGRESO_DOCUMENTOS]: { operac: '2', tippla: '143', hasMoneda: true },
  [PlanillaBancoTipo.RETIRO_DOCUMENTOS]: { operac: '1,2', tippla: '136', hasMoneda: false },
  [PlanillaBancoTipo.PROTESTO]: { operac: '1,2', tippla: '137', hasMoneda: true },
  [PlanillaBancoTipo.CANCELACION_DESCUENTO]: { operac: '2', tippla: '138', hasMoneda: false },
  [PlanillaBancoTipo.CARGO_DOCUMENTO]: { operac: '1,2,6', tippla: '144', hasMoneda: true },
  [PlanillaBancoTipo.RENOVACION_DESCUENTO]: { operac: '2', tippla: '138', hasMoneda: false },
  [PlanillaBancoTipo.RENOVACION_COBRANZA]: { operac: '1', tippla: '138', hasMoneda: false }
}