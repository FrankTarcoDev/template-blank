export enum TAB_TYPE {
    "MOVIMIENTOS" = 1,
    "OPERACIONES_BANCARIAS" = 2,
    "MOVIMIENTOS_NO_REGISTRADO_BANCO" = 3,
    "OPERACIONES_NO_CONCILIADAS" = 4
}

export const OPCIONES_OPERACIONES = {
    'FECHA': 'Importe y Fecha',
    'OPERACION': 'Importe y Operación'
} as const
