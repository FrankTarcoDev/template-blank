import { SenderApprove } from "@shared/modulos/comercial-logistica/models/sender-approve";
import { OrdenPedidoResponse } from "../models/orden-pedido-response.model";
import { InputsMdApprove } from "@shared/modals/comercial-logistica/models/inputs-md-approve";

export function buildSenderOrdenPedido(row: OrdenPedidoResponse): SenderApprove {
    return {
        numint: row?.numint,
        situacdaNombre: row?.situacdaNombre || '',
        tipoDocumento: 'O. PEDIDO',
        femisi: row?.femisi || '',
        razonsocial: row?.razonsocial || '',
        dident: row?.dident || row?.codcli || '',
        moneda: row?.moneda || '',
        preven: row?.preven?.toString() || '',
        codcpag: row?.codcpag?.toString() || '',
        condicionpago: row?.condicionpago || '',
        comentario: '',
        observacion: '',
        percep: 0,
        fentreg: row?.fentreg || '',
        serie: row?.serie || '',
        numero: row?.numero?.toString() || '',
        nomucreac: row?.nomucreac || '',
        hcreac: row?.hcreac || '',
        nomuactua: row?.nomuactua || '',
        hactua: row?.hactua || '',
        fproyec: row?.fentreg || ''
    }
}

export const ORDEN_PEDIDO_FIELDS_CONFIG: InputsMdApprove = {
    tipoDocumento: true,
    fechaEmision: true,
    serieNumero: true,
    fechaEntrega: true,
    razonSocial: true,
    ruc: true,
    importe: true,
    importePercep: true,
    condicionPago: true,
    fechaProyectada: true,
    observacion: true,
    comentario: true
}