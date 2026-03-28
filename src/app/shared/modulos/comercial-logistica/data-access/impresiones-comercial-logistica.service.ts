import { inject, Injectable } from '@angular/core';
import { ImpresionesComercialService } from '@comercial/shared/data-access/impresiones-comercial.service';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { ImpresionesLogisticaService } from 'modulos/logistica/shared/data-access/impresiones-logistica.service';

@Injectable({
    providedIn: 'root'
})

export class ImpresionesComercialLogisticaService {

    private impresionesComercialService = inject(ImpresionesComercialService)
    private impresionesLogisticaService = inject(ImpresionesLogisticaService)

    private mapAPI: Record<number, (numint: number, esAgrupado: boolean) => void> = {
        [TIPO_DOCUMENTO.FACTURA]: (numint, esAgrupado) => this.impresionesComercialService.printPorTipoDocumentoPDF({ tipdoc: TIPO_DOCUMENTO.FACTURA, numint }, esAgrupado),
        [TIPO_DOCUMENTO.BOLETA]: (numint, esAgrupado) => this.impresionesComercialService.printPorTipoDocumentoPDF({ tipdoc: TIPO_DOCUMENTO.BOLETA, numint }, esAgrupado),
        [TIPO_DOCUMENTO.NOTA_CREDITO]: (numint, esAgrupado) => this.impresionesComercialService.printPorTipoDocumentoPDF({ tipdoc: TIPO_DOCUMENTO.NOTA_CREDITO, numint }, esAgrupado),
        [TIPO_DOCUMENTO.NOTA_DEBITO]: (numint, esAgrupado) => this.impresionesComercialService.printPorTipoDocumentoPDF({ tipdoc: TIPO_DOCUMENTO.NOTA_DEBITO, numint }, esAgrupado),
        [TIPO_DOCUMENTO.COTIZACION]: (numint) => this.impresionesComercialService.printCotizacionPDF(numint),
        [TIPO_DOCUMENTO.ORDEN_PEDIDO]: (numint) => this.impresionesComercialService.printOrdenPedidoPDF(1, numint),
        [TIPO_DOCUMENTO.GUIA_REMISION]: (numint) => this.impresionesComercialService.printGuiaRemisionPDF(numint, false),
        [TIPO_DOCUMENTO.COMPROBANTE_PERCEPCION]: (numint) => this.impresionesComercialService.printComprobantePercepcionPDF(numint),
        [TIPO_DOCUMENTO.ORDEN_DEVOLUCION]: (numint) => this.impresionesComercialService.printOrdenDevolucionPDF(1, numint),
        [TIPO_DOCUMENTO.REQ_COMPRA]: (numint) => this.impresionesLogisticaService.printRequerimientoCompraPDF(3, numint),
        [TIPO_DOCUMENTO.ORDEN_COMPRA]: (numint) => this.impresionesLogisticaService.printOrdenCompraPDF(1, numint),
        [TIPO_DOCUMENTO.TOMA_INVENTARIO]: (numint) => this.impresionesLogisticaService.printTomaInventarioPDF(1, numint),
    }

    printPorTipoDocumentoComercialLogisticaPDF(tipdoc: number, numint: number, esAgrupado: boolean = false) {
        this.mapAPI[tipdoc]?.(numint, esAgrupado)
    }
}
