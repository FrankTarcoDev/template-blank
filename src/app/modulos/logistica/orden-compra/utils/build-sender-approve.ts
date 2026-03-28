import { SenderApprove } from "@shared/modulos/comercial-logistica/models/sender-approve";
import { OrdenCompraResponse } from "../models/orden-compra-response.model";
import { InputsMdApprove } from "@shared/modals/comercial-logistica/models/inputs-md-approve";

export function buildSenderOrdenCompra(row: OrdenCompraResponse): SenderApprove {
    return {
        numint: row?.numint,
        situacdaNombre: row?.situacdanombre || '',
        tipoDocumento: 'O. COMPRA',
        femisi: row?.femisi || '',
        razonsocial: row?.razonsocial || '',
        dident: row?.dident || row?.codcli || '',
        moneda: row?.moneda || '',
        preven: row?.preven?.toString() || '',
        codcpag: row?.codcpag?.toString() || '',
        condicionpago: row?.condicionpago || '',
        comentario: '',
        observacion: '',
        serie: row?.serie || '',
        numero: row?.numero?.toString() || '',
        nomucreac: row?.nomucreac || '',
        hcreac: row?.hcreac || '',
        nomuactua: row?.nomuactua || '',
        hactua: row?.hactua || ''
    }
}

export const ORDEN_COMPRA_FIELDS_CONFIG: InputsMdApprove = {
    tipoDocumento: true,
    fechaEmision: true,
    serieNumero: true,
    fechaEntrega: false,
    razonSocial: true,
    ruc: true,
    importe: true,
    importePercep: false,
    condicionPago: true,
    fechaProyectada: false,
    observacion: false,
    comentario: true
}