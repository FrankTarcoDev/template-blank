export function getPartesNombreCliente(nombre?: string): {
  apepat: string | null,
  apemat: string | null,
  nombre: string | null,
  status: boolean
} {
  const result = { apepat: null, apemat: null, nombre: null, status: false };

  if (!nombre || nombre.trim() == '') {
    return result;
  }
  const partes = nombre.trim().split(/\s+/)
  if (partes.length < 3) return result

  const apellidoPaterno = partes[0] ?? ''
  const apellidoMaterno = partes[1] ?? ''
  const nombres = partes.slice(2).join(' ') ?? ''

  result.apepat = apellidoPaterno
  result.apemat = apellidoMaterno
  result.nombre = nombres
  result.status = true
  return result
}