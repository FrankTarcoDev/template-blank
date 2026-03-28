import { WritableSignal } from "@angular/core"
import { DetalleDocumentosCab } from "@shared/models/comercial-logistica/models-comercial-logistica.model"
import { FactoresListComercial, FactoresListLogistica, HeaderDataSender } from "./datasender"
import { keyLogistica } from "modulos/logistica/shared/utils/constantes"
import { keyDocumento } from "../utils/constantes"
import { keyComercial } from "@comercial/shared/utils/constantes"

export interface ArticuloInputConfig {
    row?: DetalleDocumentosCab
    dataSender?: WritableSignal<HeaderDataSender>
    detalle?: WritableSignal<DetalleDocumentosCab[]>
    factores?: FactoresListComercial | FactoresListLogistica
    detalleSize?: number
    keyDocumento?: keyLogistica
    disableExtra?: boolean
    includeAll?: boolean
}

export interface RegistroMasivoConfig {
    data?: any[]
    detalle?: WritableSignal<DetalleDocumentosCab[]>
    factores?: FactoresListComercial | FactoresListLogistica
    detalleSize?: number
    disabledExtra?: boolean
    addMock?: boolean
}

export interface AddItemConfig {
    isOpenAdicionar?: WritableSignal<boolean>
    tipinv?: WritableSignal<number>
    codalm?: WritableSignal<number>
    dataSender?: WritableSignal<HeaderDataSender>
    formulario?: any
    keyDocumento?: keyDocumento
    detalle?: WritableSignal<DetalleDocumentosCab[]>
    factores?: FactoresListComercial | FactoresListLogistica
    detalleSize?: number
    data?: DetalleDocumentosCab
    disabledExtra?: boolean
    includeAll?: boolean
}

export const docsWithoutDocumentoRelacion: keyDocumento[] = [
    keyComercial.COTIZACION,
    keyComercial.COTIZACION_PRODUCCION
]

export const docsWithCodtitDefault: keyDocumento[] = [
    keyLogistica.REQ_COMPRA,
    keyLogistica.ORDEN_COMPRA
]

export const docsWithCodtitcomSearch: keyDocumento[] = [
    keyLogistica.GUIA_INTERNA_OC,
    keyLogistica.GUIA_INTERNA_SERVICIOS,
    keyLogistica.GUIA_DESPACHO_OP
]
