import { PlanillaBancoTipo } from '@cuentas-cobrar/planilla-bancos/utils/constantes';
import { CONFIG_CABECERA_PLANILLA_DEFAULT } from './constantes';
import { CONFIG_CABECERA_PLANILLA_ENVIO_DOCUMENTOS, CONFIG_CABECERA_PLANILLA_INGRESO_DOCUMENTOS, CONFIG_CABECERA_PLANILLA_RETIRO_BANCO } from '@cuentas-cobrar/planilla-bancos/utils/configuracion';

export const fieldConfigCabecera = {
  [PlanillaBancoTipo.ENVIO_DOCUMENTOS]: CONFIG_CABECERA_PLANILLA_ENVIO_DOCUMENTOS,
  [PlanillaBancoTipo.INGRESO_DOCUMENTOS]: CONFIG_CABECERA_PLANILLA_INGRESO_DOCUMENTOS,
  [PlanillaBancoTipo.RETIRO_DOCUMENTOS]: CONFIG_CABECERA_PLANILLA_RETIRO_BANCO,
  [PlanillaBancoTipo.CANCELACION_DESCUENTO]: CONFIG_CABECERA_PLANILLA_RETIRO_BANCO
};
export const hasOperacion = {
  [PlanillaBancoTipo.ENVIO_DOCUMENTOS]: true,
  [PlanillaBancoTipo.INGRESO_DOCUMENTOS]: true,
}