import { ClienteResponse } from "@archivos/cliente/mantenimiento/models/cliente-response.model";
import { DocumentoRegistroCompras } from "../models/registro-compras-request";

export function mapIAToRegistroCompras(cliente: ClienteResponse, data: DocumentoRegistroCompras): DocumentoRegistroCompras {
    const { dident, razonc, codcli, tident } = cliente
    const { nserie, numero,tdocum,femisi,concep,tipmon,base,igv,nogravado,isc,otrtri,importe,dias,fvenci,motivo,bienser,swafeccion,icbper} = data
    return {
        codpro: codcli,
        razon: razonc,
        tident,
        dident,
        disabledProveedor: !!codcli,
        nserie,
        numero,
        tdocum,
        femisi,
        concep,
        moneda: tipmon,
        base,
        igv,
        nogravado,
        isc,
        otrtri,
        icbper,
        importe,
        dias,
        fvenci,
        motivo,
        bienser,
        swafeccion
    }
}