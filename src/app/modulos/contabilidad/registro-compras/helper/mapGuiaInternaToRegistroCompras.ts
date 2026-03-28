import { DocumentoRegistroCompras } from "../models/registro-compras-request";

export function mapGuiaInternaToRegistroCompras(data:DocumentoRegistroCompras, currentData: DocumentoRegistroCompras):DocumentoRegistroCompras{
    const {codsuc, codpro, razon, tident, dident, tdocum, cuenta, dh, nserie, numero, femisi, tipcam, dias, fvenci, moneda, factor, bienser, motivo, swafeccion, 
        importe, igv, base, nogravado, isc, otrtri, icbper, concep
    } = data 
    return {
        codsuc,
        codpro,
        disabledProveedor: !!codpro,
        razon,
        tident,
        dident,
        tdocum,
        cuenta,
        dh,
        nserie,
        numero,
        femisi,
        tipcam,
        dias,
        fvenci,
        moneda,
        factor,
        bienser,
        motivo,
        swafeccion,
        importe,
        igv,
        base,
        nogravado,
        isc,
        otrtri,
        icbper,
        concep: currentData.concep || concep
    }

}