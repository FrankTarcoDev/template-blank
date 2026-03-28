export enum REPORTE {
  DOCUMENTOS_PENDIENTES = 'documentos_pendientes',
  DOCUMENTOS_CANCELADOS = 'documentos_cancelados',
  DOCUMENTOS_PENDIENTES_FECHA = 'documentos_pendientes_fecha',
}
export const REPORT_CONFIG = {
  [REPORTE.DOCUMENTOS_PENDIENTES]: {
    inputs: [
      { key: 'cliente' },
      { key: 'vendedor' },
      { key: 'grupo' },
      { key: 'sucursal' },
      { key: 'checkboxes' },
    ],
    listas: [{ key: 'documentos' }, { key: 'ubicaciones' }],
  },
  [REPORTE.DOCUMENTOS_CANCELADOS]: {
    inputs: [
      { key: 'orderBy' },
      { key: 'fechas' },
      { key: 'cliente' },
      { key: 'vendedor' },
      { key: 'sucursal' },
    ],
    listas: [{ key: 'documentos' }, { key: 'libros' }],
  },
  [REPORTE.DOCUMENTOS_PENDIENTES_FECHA]: {
    inputs: [{ key: 'cliente' }, { key: 'fechaHasta' }],
    listas: [{ key: 'documentos' }, { key: 'ubicaciones' }],
  },
};
export const ORDER_BY_LIST = [
    { codigo: 0, descri: 'Tipo de documento', id: 'tipoDoc' },
    { codigo: 1, descri: 'Tipo de cancelación', id: 'tipoCancelacion' },
    { codigo: 2, descri: 'Vendedor', id: 'vendedor' }
];