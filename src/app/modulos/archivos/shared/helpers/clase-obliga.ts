import { ClasesArticulo } from "@archivos/articulo/mantenimiento/models/articulo.model";
import { Clase } from "@archivos/cliente/mantenimiento/models/cliente-response.model";

export function conditionObliga(row: Clase | ClasesArticulo): boolean { return row.obliga == 'S' && row.codigo == 'ND' }

export function hasClassObligaWithoutCodigo(data: Clase[] | ClasesArticulo[]): boolean {
    return (data ?? []).some(row => conditionObliga(row))
}

export function getRowClass(row: Clase | ClasesArticulo) { return { 'text-error fw-bold': conditionObliga(row) } }

export function canShowUpdate(row: Clase | ClasesArticulo, key: string, mapKeyClases: string, data: Clase[] | ClasesArticulo[], valueObliga: number): boolean {
    if (key != mapKeyClases) return true
    if (row.clase != valueObliga) return true
    return !hasClassObligaWithoutCodigo(data)
}
