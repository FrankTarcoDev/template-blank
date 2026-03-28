export function getFecha(fecha?: string): {
  periodo: number | null,
  mes: number | null,
  dia: number | null
} {
  const result = { periodo: null, mes: null, dia: null };

  if (!fecha || fecha.trim() === '') {
    return result;
  }
  // Separar por "-"
  const parts = fecha.split('-').filter(Boolean);

  if (parts.length === 3) {
    result.periodo = Number(parts[0]) || null;  // yyyy
    result.mes = Number(parts[1]) || null;      // MM
    result.dia = Number(parts[2]) || null;      // dd
  }
  return result;
}