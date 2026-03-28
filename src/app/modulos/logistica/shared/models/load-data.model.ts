import { ClienteResponse } from "@archivos/cliente/mantenimiento/models/cliente-response.model"
import { SesionService } from "core-tsi"
import { ClienteLogisticaStoreService } from "../ui/cabecera-documento-logistica/store/cliente-logistica-store.service"

export interface LoadDataOptions {
    changeClases?: boolean
    isDocPadre?: boolean
    res?: ClienteResponse
    isUpdate?: boolean
    recursos?: any
    sesion?: SesionService
    clienteStoreService?: ClienteLogisticaStoreService
}