export enum REPORTE {
  DOCUMENTOS_PENDIENTES = 'documentos_pendientes',
  DOCUMENTOS_CANCELADOS = 'documentos_cancelados',
  DOCUMENTOS_PENDIENTES_FECHA = 'documentos_pendientes_fecha',
}
export const REPORT_CONFIG = {
  [REPORTE.DOCUMENTOS_PENDIENTES]: {
    inputs: [{ key: 'proveedor' }, { key: 'fechas' }],
    listas: [{ key: 'documentos' }],
  },
  [REPORTE.DOCUMENTOS_CANCELADOS]: {
    inputs: [
      { key: 'info', info: {title: 'Fecha de Cancelación', message: 'Referida a la fecha en la cual se registro la planilla de cancelación del documento, sea esta parcial o total.'} }, 
      { key: 'proveedor' }, 
      { key: 'fechas' }
    ],
    listas: [{ key: 'documentos' }],
  },
  [REPORTE.DOCUMENTOS_PENDIENTES_FECHA]: {
    inputs: [{ key: 'proveedor' }, { key: 'fechaHasta' }],
    listas: [{ key: 'documentos' }],
  },
};