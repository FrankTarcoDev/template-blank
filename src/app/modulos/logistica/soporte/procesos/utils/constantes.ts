export enum keyProcesosSoporte {
    CALCULO_COSTO_PROMEDIO = 'calculo-costo-promedio',
    ACTUALIZA_COSTO_VENTAS = 'actualiza-costo-ventas',
    AJUSTA_COSTOS_KARDEX = 'ajusta-costos-kardex',
    CALCULO_COSTO_REPOSICION = 'calculo-costo-reposicion',
    REPROCESA_SALDO_ETIQUETAS = 'reprocesa-saldo-etiquetas'
}

export const dontUseTipinv = [keyProcesosSoporte.ACTUALIZA_COSTO_VENTAS, keyProcesosSoporte.CALCULO_COSTO_REPOSICION]
export const onlyUsePeriodo = [keyProcesosSoporte.REPROCESA_SALDO_ETIQUETAS]
export const useTableData = [keyProcesosSoporte.AJUSTA_COSTOS_KARDEX]