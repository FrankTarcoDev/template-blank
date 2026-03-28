import { CabeceraPlanilla } from "@cuentas-pagar/planilla/planilla-shared/models/cuenta-cobrar-pagar.request";
import { DetalleProvisionObligacionesRequest, ProvisionObligacionesRequest } from "../models/provision-obligaciones.request";

export function mapToProvisionObligacionesRequest (header: CabeceraPlanilla, details: DetalleProvisionObligacionesRequest[]): ProvisionObligacionesRequest {

    const {concepto, libro, periodo, mes, asiento, dia, situac, tipcam, tipmon, femisi, codsuc, uaprob } = header
    return {
        cabecera: {
            concep: concepto,
            libro,
            periodo,
            mes,
            secuencia: asiento,
            dia,
            situac,
            tipcam,
            tipmon,
            femisi,
            codsuc,
            uaprob
        },
        documentos: details.map( d => ( { ...d,
            tipcam: d.tipcam, 
            codacep: d.codcli,
            mediopago: d.tipcan,
            tipdep: d.tipcan,
            importemn: d.impor01,
            importeme: d.impor02,
            doc_codcli: d.codcli,
            doc_moneda: d.tipmon,
            doc_importe: d.importe,
            doc_femisi: d.femisi,
            doc_fvenci: d.fvenci,
            doc_serie: d.tipmon
          }))
    }
    
}