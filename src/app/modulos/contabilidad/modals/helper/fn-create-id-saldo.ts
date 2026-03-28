export function createIDSaldo(
    cuenta?: string,
    codcli?: string,
    tdocum?: string,
    serie?: string,
    numero?: string
): string {
    return [
        cuenta,
        codcli,
        tdocum,
        serie,
        numero
    ].map(v => (v ?? 'ND').trim().toUpperCase()).join('|')
}