import { RecursosService } from "@shared/data-access/recursos.service";
import { HeaderDataSender } from "@shared/modulos/comercial-logistica/models/datasender";
import { keyLogistica } from "modulos/logistica/shared/utils/constantes";
import { fechaActual } from "shared-tsi";

export function initTomaInventario(
    recursos: RecursosService, keyDocumento?: keyLogistica
): HeaderDataSender {
    return {
        tipdoc: 1,
        codmot: 1,
        femisi: keyDocumento == keyLogistica.INVENTARIO_APERTURA ? recursos.getFechaEnero() : recursos.getFechaActual(),
        tipcam: 0.0,
        periodo: recursos.getPeriodoActual(),
        numint: 0,
        numero: 0
    }
}