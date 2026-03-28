export interface PeriodoLibro {
  libro: string;
  periodo: number;
  mes: number;
}

export const parseLibroPeriodoMes = (value: string): PeriodoLibro => {
  const match = /^(\d+)-(\d+)-(\d+)$/.exec(value?.trim());

  if (!match) {
    throw new Error(`Formato inválido: ${value}. Use libro-periodo-mes`);
  }

  const [, libro, periodo, mes] = match;

  return { libro, periodo: +periodo, mes: +mes };
};
