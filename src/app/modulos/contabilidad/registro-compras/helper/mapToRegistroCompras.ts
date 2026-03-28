import { cleanNumber, formatFloat, validarVacioAndNull } from "shared-tsi";
import { IDetraccion } from "../models/detraccion.store.interface";
import { DocumentoRegistroCompras, RegistroComprasRequest } from "../models/registro-compras-request";
import { IReferenciaContable } from "../../shared/models/referencia-contable.store.interface";
import { IContabilidad } from "../../shared/models/contabilidad.store.interface";
import { IDocumentoOrigen } from "../models/documento-origen.store.interface";
import { formatCompr010 } from "@contabilidad/shared/utils/fn-format-compr010";
import { INCLUYE_DETRACCION } from "../utils/constantes";

export function mapToRegistroComprasMapper(sd:DocumentoRegistroCompras, detrac: IDetraccion, cn:IContabilidad, rc:IReferenciaContable, dori:IDocumentoOrigen, cajaID?:string): RegistroComprasRequest {
    const {tdetrac, clasTOperac, clasBYS, impdetrac, fdetrac, ddetrac } = detrac ?? {}
    const { tipo, docu } = formatCompr010(cajaID)
    const needRegimen = INCLUYE_DETRACCION.includes(+sd.swafeccion)
    const detraccionData = needRegimen
    ? {
        tdetrac: validarVacioAndNull(tdetrac) ? Number(tdetrac) : null,
        clasTOperac,
        clasBYS,
        impdetrac,
        fdetrac,
        ddetrac
        }
    : {
        tdetrac: null,
        clasTOperac: null,
        clasBYS: null,
        impdetrac: null,
        fdetrac: null,
        ddetrac: null
    };
    return ({documento: ({...sd,
        codclir: rc.codclir, codenv: rc.codenv, refere: rc.refere,
        ctagasto: cn.cuenta, ccosto: cn.ccosto, subccosto: cn.subcco, proyec: cn.proyec, ctaalternativa: cn.ctaalternativa,
        tdocumori:dori.tdocum, nserieori: dori.serie, numeroori: dori.numero, femisiori: dori.femisi,  
        ...detraccionData,
        importe: formatFloat(sd.importe), importe01: formatFloat(sd.importe01), importe02: formatFloat(sd.importe02),
        base: formatFloat(sd.base), base01: formatFloat(sd.base01), base02: formatFloat(sd.base02),
        igv: formatFloat(sd.igv), igv01: formatFloat(sd.igv01), igv02: formatFloat(sd.igv02),
        nogravado: formatFloat(sd.nogravado), nogravado01: formatFloat(sd.nogravado01), nogravado02: formatFloat(sd.nogravado02),
        isc: formatFloat(sd.isc), isc01: formatFloat(sd.isc01), isc02: formatFloat(sd.isc02),
        otrtri: formatFloat(sd.otrtri), otrtri01: formatFloat(sd.otrtri01), otrtri02: formatFloat(sd.otrtri02),
        icbper: formatFloat(sd.icbper), icbper01: formatFloat(sd.icbper01), icbper02: formatFloat(sd.icbper02),
        tipcam: cleanNumber(sd.tipcam) , tipcam01: cleanNumber(sd.tipcam01), tipcam02: cleanNumber(sd.tipcam02),
        tipcaja: tipo, doccaja:docu
    })})
}