import { formatDecimal } from "shared-tsi"
import { CajaChicaRequest } from "../models/caja-chica-request"
import { IRegisterCajaChicaStore } from "../models/IRegisterCajaChicaStore"

export function mapToCajaChicaStore(data:CajaChicaRequest):IRegisterCajaChicaStore {

    const { cabecera } = data

    const { tipo, docume, usuari, libro, codper, personal, ccosto, ccostoDesc, tippago, concep, asiento, moneda, tcambio, motivo, ctapago, fcreac, femisi, fondo, mes, periodo, uaprob, codarea, codclir, codenv, situac, aprobado } = cabecera
    return {
            tipo,
            docume,
            usuari,
            libro,
            codper,
            personal,
            disabledper: !!codper,
            ccosto,
            ccostoDesc,
            disabledccosto: !!ccosto,
            tippago,
            concep,
            asiento,
            moneda,
            tcambio,
            motivo,
            ctapago,
            fcreac,
            femisi,
            fondo: formatDecimal(fondo),
            mes: Number(mes),
            periodo: Number(periodo),
            uaprob,
            codarea,
            codclir,
            codenv,
            situac,
            aprobado
        
    }
}