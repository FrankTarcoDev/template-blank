import { DocumentosVariosModal } from "@cuentas-pagar/planilla/planilla-shared/modals/models/documentos-varios-modal"
import { DetalleProvisionObligacionesRequest } from "../models/provision-obligaciones.request"
import { cleanNumber } from "shared-tsi"
import { calcularTipoCambio } from "@contabilidad/shared/utils/fn-calculate-tcambio"

export function mapToDetalleProvisionObligaciones(data: DocumentosVariosModal, tipcam:number | string, count:number): DetalleProvisionObligacionesRequest {
    
    const {item, tipdoc, codcli, doc_razonc, codban, tipcan, numdoc, importe, femisi, fvenci, dh, refere, refere02, concep, cuenta, tipmon} = data
    const tc = calcularTipoCambio(tipmon, tipcam, { tc01: 'tcamb01', tc02: 'tcamb02' })

    const importe01 = importe * cleanNumber(tc['tcamb01'])
    const importe02 = importe * cleanNumber(tc['tcamb02'])

    return {
        item: item ?? count + 1,
        tipdoc,
        codcli,
        doc_razonc,
        codban,
        tipcan,
        numdoc,
        importe,
        impor01: cleanNumber(importe01),
        impor02: cleanNumber(importe02), 
        femisi,
        fvenci,
        dh,
        refere,
        refere02,
        concep,
        cuenta,
        tipmon: tipmon ?? 'PEN',
        tipcam: tipcam,
        ...tc
    }
}