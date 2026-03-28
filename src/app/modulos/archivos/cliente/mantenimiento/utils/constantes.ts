import { FORM_CONTACTO } from "@archivos/contacto/utils/config";
import { FORM_DIRECCION_ENVIO } from "./configuracion-detalle";
import { dataTableBancosCliente, dataTableClaseCliente, dataTableCondicionesPagoCliente, dataTableContactoCliente, dataTableDireccionesCliente } from "./datatable";

export enum DETALLE_CLIENTE {
    CLASES = 'clases',
    CONTACTOS = 'contacto',
    DIRECCIONES = 'direcciones-envio',
    BANCOS = 'bancos',
    CONDICION_PAGO = 'condicion-pago'
}

export const mapTableHeaderCliente = {
    [DETALLE_CLIENTE.CLASES]: dataTableClaseCliente,
    [DETALLE_CLIENTE.CONDICION_PAGO]: dataTableCondicionesPagoCliente,
    [DETALLE_CLIENTE.CONTACTOS]: dataTableContactoCliente,
    [DETALLE_CLIENTE.DIRECCIONES]: dataTableDireccionesCliente,
    [DETALLE_CLIENTE.BANCOS]: dataTableBancosCliente
}

const mapKeyDetalleCliente = {
    [DETALLE_CLIENTE.CLASES]: 'clase',
    [DETALLE_CLIENTE.CONDICION_PAGO]: 'codpag',
    [DETALLE_CLIENTE.CONTACTOS]: 'codcont',
    [DETALLE_CLIENTE.DIRECCIONES]: 'codenv',
    [DETALLE_CLIENTE.BANCOS]: 'codban'
}

const mapFormInputs = {
    [DETALLE_CLIENTE.CONTACTOS]: FORM_CONTACTO,
    [DETALLE_CLIENTE.DIRECCIONES]: FORM_DIRECCION_ENVIO
}

export function getKeyDetalleCliente(usecase: DETALLE_CLIENTE): string {
    return mapKeyDetalleCliente[usecase]
}

export function getFormInputsDetalleCliente(usecase: DETALLE_CLIENTE) {
    return mapFormInputs[usecase] || []
}