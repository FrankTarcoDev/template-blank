import { datatableAplicacion, datatableCxC, datatableCxP, datatableCxPMP, datatableLote, datatableOperacion } from "./datatable"

export enum keyCxp {
    MODAL_CxP = 'cxp',
    MODAL_CxP_MP = 'pago',
    MODAL_LOTE = 'lote',
    MODAL_CxC = 'cxc',
    MODAL_OPERACION = 'operacion',
    MODAL_APLICACION = 'aplicacion'
}

export const mapTitleModalCxp = {
    [keyCxp.MODAL_CxP]: 'Cuenta por pagar',
    [keyCxp.MODAL_CxP_MP]: 'Cuenta por pagar - Medio pago',
    [keyCxp.MODAL_LOTE]: 'Detracción por lote',
    [keyCxp.MODAL_CxC]: 'Cuenta por cobrar',
    [keyCxp.MODAL_OPERACION]: 'Documento Referencia simple',
    [keyCxp.MODAL_APLICACION]: 'Aplicaciones'
}

export const mapTipoInterlocutor = {
    [keyCxp.MODAL_CxP]: 'proveedor',
    [keyCxp.MODAL_CxP_MP]: 'proveedor',
    [keyCxp.MODAL_LOTE]: 'proveedor',
    [keyCxp.MODAL_CxC]: 'cliente',
    [keyCxp.MODAL_OPERACION]: 'cliente',
    [keyCxp.MODAL_APLICACION]: 'cliente'
}

export const mapLabelInterlocutor = {
    [keyCxp.MODAL_CxP]: 'Proveedor',
    [keyCxp.MODAL_CxP_MP]: 'Interlocutor',
    [keyCxp.MODAL_LOTE]: 'Interlocutor',
    [keyCxp.MODAL_CxC]: 'Interlocutor',
    [keyCxp.MODAL_OPERACION]: 'Interlocutor',
    [keyCxp.MODAL_APLICACION]: 'Interlocutor'
}

export const mapDataTableModalCxp = {
    [keyCxp.MODAL_CxP]: datatableCxP,
    [keyCxp.MODAL_CxP_MP]: datatableCxPMP,
    [keyCxp.MODAL_LOTE]: datatableLote,
    [keyCxp.MODAL_CxC]: datatableCxC,
    [keyCxp.MODAL_OPERACION]: datatableOperacion,
    [keyCxp.MODAL_APLICACION]: datatableAplicacion
}