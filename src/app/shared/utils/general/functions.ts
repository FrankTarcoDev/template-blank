import { ImpresionesGeneralService } from '@shared/modals/comercial-logistica/data-access/impresiones-general.service'
import { PRINT_FORMAT, TIPO_DOCUMENTO } from '@shared/utils/general/constantes'
import { ImpresionesComercialService } from 'modulos/comercial/shared/data-access/impresiones-comercial.service'
import { ImpresionesLogisticaService } from 'modulos/logistica/shared/data-access/impresiones-logistica.service'

interface PrintDocumentoParams {
    tipoDocumento: TIPO_DOCUMENTO
    numint: number
    formato?: PRINT_FORMAT
    isDetalle?: boolean
}

export function printDocumento({ tipoDocumento, numint, formato = PRINT_FORMAT.A4, isDetalle = false }: PrintDocumentoParams,
    services: {
        comercial: ImpresionesComercialService
        logistica: ImpresionesLogisticaService
        general: ImpresionesGeneralService
    }) {
    const { comercial, logistica, general } = services
    const formatoFinal = isDetalle ? PRINT_FORMAT.A4 : formato

    switch (tipoDocumento) {

        case TIPO_DOCUMENTO.FACTURA:
            return comercial.printFormatAgrupadoFacturaPDF(formatoFinal == PRINT_FORMAT.TICKET ? 2 : 3, numint, false)

        case TIPO_DOCUMENTO.BOLETA:
            return comercial.printFormatAgrupadoBoletaPDF(formatoFinal == PRINT_FORMAT.TICKET ? 2 : 3, numint, false)

        case TIPO_DOCUMENTO.NOTA_CREDITO:
            return comercial.printFormatAgrupadoGeneralPDF(TIPO_DOCUMENTO.NOTA_CREDITO, numint, false)

        case TIPO_DOCUMENTO.NOTA_DEBITO:
            return comercial.printFormatAgrupadoGeneralPDF(TIPO_DOCUMENTO.NOTA_DEBITO, numint, false)

        case TIPO_DOCUMENTO.COMPROBANTE_PERCEPCION:
            return comercial.printComprobantePercepcionPDF(numint)

        case TIPO_DOCUMENTO.COTIZACION:
            if (formatoFinal == PRINT_FORMAT.A4DESC)
                return comercial.printCotizacionDescuentoPDF(numint)
            if (formatoFinal == PRINT_FORMAT.TICKET)
                return comercial.printCotizacionTicketPDF(numint)
            return comercial.printCotizacionPDF(numint)

        case TIPO_DOCUMENTO.ORDEN_PEDIDO:
            return comercial.printOrdenPedidoPDF(formatoFinal == PRINT_FORMAT.A4ADIC ? 4 : 1, numint)

        case TIPO_DOCUMENTO.GUIA_REMISION:
            if (formatoFinal == PRINT_FORMAT.TICKET)
                return comercial.printGuiaRemisionTicketPDF(numint)
            return comercial.printGuiaRemisionPDF(numint, false)

        case TIPO_DOCUMENTO.GUIA_INTERNA:
            return logistica.printGuiaInternaPDF(1, numint)

        case TIPO_DOCUMENTO.ORDEN_PRODUCCION:
            if (formatoFinal == PRINT_FORMAT.MATERIALS)
                return general.printOrdenProduccionMaterialesPDF(numint)
            return general.printOrdenProduccionEstandarPDF(1, numint)

        case TIPO_DOCUMENTO.ORDEN_COMPRA:
            return logistica.printOrdenCompraPDF(formatoFinal == PRINT_FORMAT.A4COLOR ? 2 : 1, numint)

        case TIPO_DOCUMENTO.GUIA_RECEPCION:
            return general.printGuiaRecepcionEstandarPDF(numint)

        case TIPO_DOCUMENTO.TOMA_INVENTARIO:
            return logistica.printTomaInventarioPDF(1, numint)

        case TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION:
            return general.printGuiaInternaProduccionEstandarPDF(numint)

        case TIPO_DOCUMENTO.DOC_IMPORTACION:
            return general.printDocumentoImportacionEstandarPDF(formatoFinal == PRINT_FORMAT.A4COLOR ? 2 : 1, numint)

        case TIPO_DOCUMENTO.GUIA_INTERNA_SERVICIOS:
            return logistica.printGuiaInternaServiciosPDF(numint)

        case TIPO_DOCUMENTO.REQ_COMPRA:
            return logistica.printRequerimientoCompraPDF(formatoFinal == PRINT_FORMAT.A4COLOR ? 2 : 1, numint)

        case TIPO_DOCUMENTO.ORDEN_COMPRA_IMPORTACION:
            return general.printOrdenCompraImportacionEstandarPDF(numint)

        case TIPO_DOCUMENTO.CONTRATO:
            return general.printContratoEstandarPDF(numint)

        case TIPO_DOCUMENTO.REQ_RENDICION:
            return general.printReqRendicionEstandarPDF(numint)

        case TIPO_DOCUMENTO.ORDEN_DEVOLUCION:
            return comercial.printOrdenDevolucionPDF(1, numint)

        default:
            console.warn('Tipo documento no soportado')
            return
    }
}