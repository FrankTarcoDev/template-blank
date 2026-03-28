import { keyLogistica } from "modulos/logistica/shared/utils/constantes";

export const pathTomaInventarioApertura = `/logistica/toma-inventario/inventario-apertura/modificar`
export const pathTomaInventarioMensual = `/logistica/toma-inventario/inventario-mensual/modificar`

export const getKeyTomaInventario = (path: string, isUpdate: boolean): keyLogistica =>
    MAP_KEY_TOMA_INVENTARIO[path.split('?')[0].replace(isUpdate ? '' : '/nuevo', isUpdate ? '' : '/modificar')] ?? keyLogistica.INVENTARIO_APERTURA

export const MAP_KEY_TOMA_INVENTARIO: Record<string, keyLogistica> = {
    [pathTomaInventarioApertura]: keyLogistica.INVENTARIO_APERTURA,
    [pathTomaInventarioMensual]: keyLogistica.INVENTARIO_MENSUAL
}