import { validaArray } from "shared-tsi";
import { DocumentosPendientesResponse } from "../models/documentos-pendientes-response";

export function calcularSaldosDocumentosPendientes(dataList: DocumentosPendientesResponse[]) {
    
    let saldoSoles = 0
    let saldoDolares = 0

    if(!validaArray(dataList)){
        return { saldoSoles, saldoDolares }
    }
    
    dataList.forEach(item => {
        if (item.tipmon == 'PEN') {
            saldoSoles += +item.saldo || 0
        } else if (item.tipmon == 'USD') {
            saldoDolares += +item.saldo || 0
        }
    })
    saldoSoles = +saldoSoles.toFixed(2)
    saldoDolares = +saldoDolares.toFixed(2)

    return { saldoSoles, saldoDolares }
} 