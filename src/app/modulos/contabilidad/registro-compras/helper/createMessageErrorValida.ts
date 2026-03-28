import { allMesesObj, formatDateToDDMMYYYY, formatDecimal } from "shared-tsi"

export const messageErrorValida = (result:any, serie:string, numero:string) => {
    return `El documento <b>${serie ? serie + ' -' : ''} ${numero}</b> Ya fue registrado en el sistema.
            Libro: <b> ${result.libro} </b>
            Periodo: <b> ${result.periodo} </b>
            Mes: <b> ${result.mes?.toString().padStart(2, '0')} - ${allMesesObj[result.mes]} </b>
            ${result.asiento ? `Asiento: <b> ${result.asiento ? result.asiento : ''}` : ''} </b>
            
            Verifica la información o continua con otro comprobante`
}

export const messageErrorValidaSire = (serie:string, numero:string, codpro:string, femisi: string, monto:number) => {
    return `No se encontró el documento en SUNAT con los datos proporcionados.

    El proceso de validación consideró:
    • Serie: <b>${serie || '-'}</b>
    • Número: <b>${numero}</b>
    • Proveedor (RUC): <b>${codpro}</b>
    • Fecha de emisión: <b>${formatDateToDDMMYYYY(femisi)}</b>
    • Monto: <b>${formatDecimal(monto, '1.2-2')}</b>

    Verifique que la información coincida correctamente con la registrada en SUNAT.`
}