import { formatDateToDDMMYYYY } from "shared-tsi"

export const createMessageErrorTC = (date: string): string => {
    return `No hay tipo de cambio para la fecha
            <b>${formatDateToDDMMYYYY(date)}</b>`
}