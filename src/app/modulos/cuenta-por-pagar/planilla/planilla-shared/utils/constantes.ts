import { datatablePlanillaAbonos, datatablePlanillaAbonosAprobacion, datatablePlanillaDocumentosVarios, datatablePlanillaDocumentosVariosAprobacion, datatablePlanillaPago, datatablePlanillaPagoAprobacion } from "./datatable-consultas"

export enum keyCxp {
    PLANILLA_PAGO = 'planilla-pago',
    PLANILLA_CANJES = 'planilla-canjes',
    PLANILLA_DOC_VARIOS = 'documentos-varios',
    PLANILLA_DOC_VARIOS_CARGOS_ABONOS = 'documentos-varios-cargos-abonos',
    PLANILLA_PROVISION_OBLIGACIONES = 'provision-obligaciones'
}

export const mapTitleCxp = {
    [keyCxp.PLANILLA_PAGO]: 'Consulta de planilla de cuentas por pagar',
    [keyCxp.PLANILLA_CANJES]: 'Consulta de planilla de canjes y refinanciaciones',
    [keyCxp.PLANILLA_DOC_VARIOS]: 'Consulta de documentos varios proveedores',
    [keyCxp.PLANILLA_DOC_VARIOS_CARGOS_ABONOS]: 'Consulta de documentos varios con cargos y abonos',
    [keyCxp.PLANILLA_PROVISION_OBLIGACIONES]: 'Consulta de provisión de obligaciones'
}

export const mapTitleTableCxp = {
    [keyCxp.PLANILLA_PAGO]: 'Planilla de pago',
    [keyCxp.PLANILLA_CANJES]: 'Planilla de canjes',
    [keyCxp.PLANILLA_DOC_VARIOS]: 'Planilla de documentos varios',
    [keyCxp.PLANILLA_DOC_VARIOS_CARGOS_ABONOS]: 'Planilla de documentos con cargos y abonos'
}

export const mapTitleRegisterCxp = {
    [keyCxp.PLANILLA_PAGO]: 'Planilla de pagos de documentos',
    [keyCxp.PLANILLA_CANJES]: 'Planilla de canjes y refinanciaciones',
    [keyCxp.PLANILLA_DOC_VARIOS]: 'Planilla de documentos varios proveedor',
    [keyCxp.PLANILLA_DOC_VARIOS_CARGOS_ABONOS]: 'Planilla de documentos varios con cargos y abonos',
    [keyCxp.PLANILLA_PROVISION_OBLIGACIONES]: 'Planilla de provisión de obligaciones'
}

export const mapClaseCxp = {
    [keyCxp.PLANILLA_PAGO]: 17,
    [keyCxp.PLANILLA_CANJES]: 19,
    [keyCxp.PLANILLA_DOC_VARIOS]: 18,
    [keyCxp.PLANILLA_DOC_VARIOS_CARGOS_ABONOS]: 18
}

export const mapPathCxp = {
    [keyCxp.PLANILLA_PAGO]: 'planilla-pagos',
    [keyCxp.PLANILLA_CANJES]: 'planilla-canjes',
    [keyCxp.PLANILLA_DOC_VARIOS]: 'planilla-documentos-varios',
    [keyCxp.PLANILLA_DOC_VARIOS_CARGOS_ABONOS]: 'planilla-documentos-varios',
    [keyCxp.PLANILLA_PROVISION_OBLIGACIONES]: 'planilla-provision-obligaciones'
}

export const mapTableCxp = {
    [keyCxp.PLANILLA_PAGO]: {
        NORMAL: datatablePlanillaPago,
        APROBACION: datatablePlanillaPagoAprobacion
    },
    [keyCxp.PLANILLA_CANJES]: {
        NORMAL: datatablePlanillaPago,
        APROBACION: datatablePlanillaPago
    },
    [keyCxp.PLANILLA_DOC_VARIOS]: {
        NORMAL: datatablePlanillaDocumentosVarios,
        APROBACION: datatablePlanillaDocumentosVariosAprobacion
    },
    [keyCxp.PLANILLA_DOC_VARIOS_CARGOS_ABONOS]: {
        NORMAL: datatablePlanillaAbonos,
        APROBACION: datatablePlanillaAbonosAprobacion
    }
}

export const situaciones = [
    { situac: 'A', desc: "A-EMITIDA" },
    { situac: 'B', desc: "B-CONTABILIZADA" },
    { situac: 'J', desc: "J-ANULADA" }
]


