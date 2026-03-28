export const SITUACIONES_PROYECTO = {
  EMITIDA:  { codigo: 'A', descripcion: 'Emitida' },
  ANULADA:  { codigo: 'J', descripcion: 'Anulada' },
  CERRADA:  { codigo: 'I', descripcion: 'Cerrada' },
  LIQUIDADA:{ codigo: 'L', descripcion: 'Liquidada' }
} as const;

export const situacionList = Object.values(SITUACIONES_PROYECTO).map(s => ({
  codigo: s.codigo,
  descri: s.descripcion
}));

export type SituacionCodigo = typeof SITUACIONES_PROYECTO[keyof typeof SITUACIONES_PROYECTO]['codigo'];

export const situacionProyectoKeyList = Object.fromEntries(
  Object.values(SITUACIONES_PROYECTO).map(s => [s.codigo, s.descripcion])
) as Record<SituacionCodigo, string>;