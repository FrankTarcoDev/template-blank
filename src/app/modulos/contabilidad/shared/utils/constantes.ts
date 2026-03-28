export const SITUACIONES_CONTABILIDAD = [
  { situac: '0', desc: '0-Libre' },
  { situac: '1', desc: '1-Proceso' },
  { situac: '2', desc: '2-Contabilizado' },
  { situac: '9', desc: '9-Anulado' },
];

export const GASTOS_VINCULADOS = [
  { codigo: 0, descri: 'Gasto no vinculado' },
  { codigo: 1, descri: 'Gasto vinculado' },
  { codigo: 2, descri: 'No incluido' },
];

export const PROVEEDOR_ADQUIRIENTE = [
  { codigo: true, descri: 'Proveedor' },
  { codigo: false, descri: 'Adquiriente' }
];

export const SI_NO = [
  { codigo: 'S', descri: 'Si' },
  { codigo: 'N', descri: 'No' }
]

export const SIGNO_CONTABILIDAD = [
  { codigo: 1, descri: 'Positivo' },
  { codigo: -1, descri: 'Negativo' },
  { codigo: 0, descri: 'Mixto' }
]

export const FACTORES_TDOCUMENTO = [
  { codigo: 56, descri: 'IGV No Domiciliados' },
  { codigo: 57, descri: 'IGV Sin acreditar' },
  { codigo: 58, descri: 'IGV Mixto' },
  { codigo: 59, descri: 'IGV No gravado' },
  { codigo: 60, descri: 'IGV Gravado' },
  { codigo: 61, descri: 'IGV de Honorarios' },
];