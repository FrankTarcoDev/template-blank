import { calcularTipoCambio } from "@contabilidad/shared/utils/fn-calculate-tcambio";
import { RetencionDetalle, RetencionRequest } from "../models/retencion-request";
import { RetencionStore } from "../models/retencion-store";

export function mapToRetencionRequest(store: RetencionStore, id_cia:number, detail?:RetencionDetalle[], extemporaneaMode?:boolean): RetencionRequest {
    const {libro, periodo, mes, serie, numero, femisi, tcambio, moneda, cuentaigv, cuentaret, codpro, razonc, disabledCuentaIgv, disabledCuentaRet, disabledProveedor,
        asiento, numint
    } = store
    const tc = calcularTipoCambio(moneda, tcambio, { tc01: 'tcamb01', tc02: 'tcamb02' })
    return {
        id_cia,
        cabecera: {
            id_cia,
            libro,
            periodo,
            mes,
            serie,
            numero: extemporaneaMode ? numero : null,
            femisi,
            moneda,
            cuentaigv: disabledCuentaIgv ? cuentaigv : null,
            cuentaret: disabledCuentaRet ? cuentaret : null,
            codigo: disabledProveedor ? codpro : null,
            razonc: disabledProveedor ? razonc : null,
            asiento,
            numint,
            ...tc
        },
        detalle: detail || []
        
    }
}