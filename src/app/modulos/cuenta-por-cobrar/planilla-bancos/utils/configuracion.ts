import { PlanillaBancoTipo } from './constantes';

export const CONFIG_CABECERA_PLANILLA_ENVIO_DOCUMENTOS = {
  firstColumn: [
    { key: 'libro' },
    { key: 'periodo' },
    { key: 'mes' },
    { key: 'dia' },
    { key: 'moneda' },
    { key: 'concepto' },
  ],
  lastColumn: [
    { key: 'asiento' },
    { key: 'situac' },
    { key: 'tipcam' },
    { key: 'operacion', label:'Operación' },
    { key: 'tipo_envio' },
  ],
};
export const CONFIG_CABECERA_PLANILLA_INGRESO_DOCUMENTOS = {
  firstColumn: [
    { key: 'libro' },
    { key: 'periodo' },
    { key: 'mes' },
    { key: 'dia' },
    { key: 'moneda' },
    { key: 'concepto' },
  ],
  lastColumn: [
    { key: 'asiento' },
    { key: 'situac' },
    { key: 'tipcam' },
    { key: 'operacion', label : 'Banco' }
  ]
}
export const CONFIG_CABECERA_PLANILLA_RETIRO_BANCO = {
  firstColumn: [
    { key: 'libro' },
    { key: 'periodo' },
    { key: 'mes' },
    { key: 'dia' },
    { key: 'concepto' },
  ],
  lastColumn: [
    { key: 'asiento' },
    { key: 'situac' },
    { key: 'tipcam' }
  ]
}
export const CONFIG_TAB_DEFAULT = {
  documento: { title: 'Documento', active: 1 },
};

export const CONFIG_TAB_PLANILLA_BANCOS = {
  [PlanillaBancoTipo.INGRESO_DOCUMENTOS]: {
    ...CONFIG_TAB_DEFAULT,
    operacion: { title: 'Depositos', active: 2 },
  },
  [PlanillaBancoTipo.CARGO_DOCUMENTO]: {
    ...CONFIG_TAB_DEFAULT,
    operacion: { title: 'Cargos', active: 2 },
  },
  [PlanillaBancoTipo.RENOVACION]: {
    ...CONFIG_TAB_DEFAULT,
    letra: { title: 'Generación de letra', active: 2 },
  }
};
