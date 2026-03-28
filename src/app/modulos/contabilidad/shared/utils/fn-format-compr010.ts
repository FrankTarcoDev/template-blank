export function formatCompr010(numint: string): { tipo: number | null, docu: number | null } {
    const result = { tipo: null, docu: null };
    if (!numint || numint === '-') return result;

    const parts = numint.split('-').filter(Boolean);
    result.tipo = parts[0] !== undefined ? Number(parts[0]) || null : null;
    result.docu = parts[1] !== undefined ? Number(parts[1]) || null : null;
    return result;
}
