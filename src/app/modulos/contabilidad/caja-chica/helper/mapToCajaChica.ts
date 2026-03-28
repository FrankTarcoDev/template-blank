import { cleanNumber } from "shared-tsi";
import { CajaChicaRequest } from "../models/caja-chica-request";
import { IRegisterCajaChicaStore } from "../models/IRegisterCajaChicaStore";
import { DetalleMantenerAsiento } from "@contabilidad/mantener-asiento/models/mantener-asiento-request";
import { IReferenciaContable } from "@contabilidad/shared/models/referencia-contable.store.interface";
import { ESTADOS_CAJA } from "@shared/utils/general/constantes-contabilidad";

export function mapToCajaChica(data:IRegisterCajaChicaStore, rc:IReferenciaContable, enableSolicitudUsecase: boolean):CajaChicaRequest{
    const { tipo, docume, usuari, libro, codper, ccosto, tippago, concep, asiento, moneda, tcambio, motivo, ctapago, fcreac, femisi, fondo, mes, periodo, uaprob, codarea, aprobado } = data
    const { codclir, codenv } = rc
    const aprobadoFinal = aprobado ?? (enableSolicitudUsecase ? ESTADOS_CAJA.EN_SOLICITUD : ESTADOS_CAJA.PAGADO)
    return {
        cabecera: {
            tipo,
            docume,
            usuari,
            libro,
            codper,
            ccosto,
            tippago,
            concep,
            asiento,
            moneda,
            tcambio,
            motivo,
            ctapago,
            fcreac,
            femisi,
            fondo:cleanNumber(fondo),
            mes,
            periodo,
            uaprob,
            codarea,
            codclir,
            codenv,
            aprobado: aprobadoFinal,
        }
    }
}

export function mapToCajaChicaContabilidad(data:IRegisterCajaChicaStore, detalle:DetalleMantenerAsiento[]):CajaChicaRequest{
    const { tipo, docume, usuari, libro, codper, ccosto, tippago, concep, asiento, moneda, tcambio, motivo, ctapago, fcreac, femisi, fondo, mes, periodo, uaprob, codarea, codclir, codenv, situac } = data
    return {
        asiento: {
            detalle,
            cabecera: {
                asiento,
                concep,
                fcreac,
                femisi,
                libro,
                mes,
                moneda,
                motivo,
                periodo,
                situac,
                usuari,
                tipcam: tcambio
            }
        },
        cabecera: {
            tipo,
            docume,
            usuari,
            libro,
            codper,
            ccosto,
            tippago,
            concep,
            asiento,
            moneda,
            tcambio,
            motivo,
            ctapago,
            fcreac,
            femisi,
            fondo:cleanNumber(fondo),
            mes,
            periodo,
            uaprob,
            codarea,
            codclir,
            codenv,
            aprobado:'A'
        }
    }
}