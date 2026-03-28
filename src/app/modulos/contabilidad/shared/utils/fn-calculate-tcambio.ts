
export interface TipoCambioKeys {
    tc01: string;
    tc02: string;
}

export function calcularTipoCambio(
    moneda: string,
    tcambio: number | string,
    keys: TipoCambioKeys
) {
    const tcambioNumber = Number(tcambio);
    const base = moneda == 'PEN'
        ? { cambiomn: 1, cambiome: 1 / tcambioNumber }
        : { cambiomn: tcambioNumber, cambiome: 1 };

    return {
        [keys.tc01]: base.cambiomn,
        [keys.tc02]: base.cambiome,
    };
}