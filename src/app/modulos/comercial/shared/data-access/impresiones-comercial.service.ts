import { inject, Injectable } from '@angular/core';
import { AlertErrorService, Recursos } from 'ng-components-tsi';
import { SesionService } from 'core-tsi';
import { CotizacionReportService } from '../../cotizacion/data-access/cotizacion-report.service';
import { OrdenPedidoReportService } from '../../orden-pedido/data-access/orden-pedido-report.service';
import { GuiaRemisionReportService } from '../../guia-remision/data-access/guia-remision-report.service';
import { ComprobantePercepcionReportService } from '../../percepcion/comprobante-percepcion/data-access/comprobante-percepcion-report.service';
import { OrdenDevolucionReportService } from '../../orden-devolucion/data-access/orden-devolucion-report.service';
import { errorImpresion, printPDF, printPDFv2 } from 'shared-tsi';
import { FormDataModel } from '../models/form-data.model';
import { ComunicacionBajaResumenDiarioReportService } from '../../consultas/comunicacion-baja-resumen-diario/data-access/comunicacion-baja-resumen-diario-report.service';
import { ComprobantesReportService } from '@shared/modulos/comercial-logistica/data-access/comprobantes-report.service';
import { ReportesPercepcionService } from '@comercial/percepcion/reportes/registro-percepciones/data-access/reportes-percepcion.service';
import { RegistroPercepcionesFiltro } from '@comercial/percepcion/reportes/registro-percepciones/models/registro-percepciones-filtro.model';
import { VentasFacturaGuiaReportService } from '@comercial/ventas-factura-guia/data-access/ventas-factura-guia-report.service';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { RegistroVentasFiltro } from '@comercial/reportes/registro-ventas/models/registro-ventas-filtro.model';
import { CostoMargenExtractoFiltro } from '@comercial/reportes/costo-margen-extracto/models/costo-margen-extracto-filtro.model';
import { ResumenVentasFiltro } from '@comercial/reportes/resumen-ventas-compras/models/registro-ventas-filtro.model';
import { RegistroGuiasFiltro } from '@comercial/reportes/registro-guias/models/registro-guias-filtro.model';
import { CostoMargenExtractoReportService } from '@comercial/reportes/costo-margen-extracto/data-access/costo-margen-extracto-report.service';
import { RegistroGuiasReportService } from '@comercial/reportes/registro-guias/data-access/registro-guias-report.service';
import { RegistroVentasReportService } from '@comercial/reportes/registro-ventas/data-access/registro-ventas-report.service';
import { ResumenVentasReportService } from '@comercial/reportes/resumen-ventas-compras/data-access/resumen-ventas-report.service';
import { ComisionesReportService } from '@comercial/comisiones/reportes/data-access/comisiones-report.service';

@Injectable({
    providedIn: 'root'
})

export class ImpresionesComercialService {

    private cotizacionReportService = inject(CotizacionReportService)
    private ordenPedidoReportService = inject(OrdenPedidoReportService)
    private guiaRemisionReportService = inject(GuiaRemisionReportService)
    private comprobantePercepcionReportService = inject(ComprobantePercepcionReportService)
    private ordenDevolucionReportService = inject(OrdenDevolucionReportService)
    private comunicacionBajaResumenDiarioReportService = inject(ComunicacionBajaResumenDiarioReportService)
    private ventasFacturaGuiaReportService = inject(VentasFacturaGuiaReportService)
    private registroVentasReportService = inject(RegistroVentasReportService)
    private costoMargenExtractoReportService = inject(CostoMargenExtractoReportService)
    private resumenVentasReportService = inject(ResumenVentasReportService)
    private registroGuiasReportService = inject(RegistroGuiasReportService)
    private comisionesReportService = inject(ComisionesReportService)

    //\\ COMPROBANTES
    private comprobantesReportService = inject(ComprobantesReportService)

    private reportesPercepcionService = inject(ReportesPercepcionService)

    //\\RECURSOS
    private readonly alertErrorService = inject(AlertErrorService)
    private readonly sesion = inject(SesionService)

    private get cia () {
        return this.sesion.getCia()
    }

    private get idCia () {
        return this.sesion.getIdCia()
    }

    //-----> COTIZACIONES
    printCotizacionPDF(numint: number) {
        this.cotizacionReportService.printEstandarPDF(numint, this.cia).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printCotizacionDescuentoPDF(numint: number) {
        this.cotizacionReportService.printDescuentosPDF(numint, this.cia).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printCotizacionTicketPDF(numint: number) {
        this.cotizacionReportService.printTicketPDF(numint, this.cia).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printCotizacionMargenUtilidadPDF(numint: number) {
        this.cotizacionReportService.printMargenUtilidadPDF(numint).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> ORDEN DE PEDIDO
    printOrdenPedidoPDF(tipo: number, numint: number) {
        this.ordenPedidoReportService.printEstandarPDF(tipo, numint, this.cia).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printOrdenPedidoMaterialesPDF(numint: number) {
        this.ordenPedidoReportService.printMaterialesPDF(numint).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printOrdenPedidoMargenUtilidadPDF(numint: number) {
        this.ordenPedidoReportService.printMargenUtilidadPDF(numint).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printOrdenPedidoCENEstandarPDF(sender: FormDataModel) {
        this.ordenPedidoReportService.importOrdenPedidoCENEstandar(sender).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printOrdenPedidoCENExtendidoPDF(sender: FormDataModel) {
        this.ordenPedidoReportService.importOrdenPedidoCENExtendido(sender).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printOrdenPedidoSaldosPDF(numint: number) {
        this.ordenPedidoReportService.printSaldosPDF(numint).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> GUIA DE REMISION
    printGuiaRemisionPDF(numint: number, agrupado: boolean) {
        this.guiaRemisionReportService.printEstandarPDF(numint, this.cia, agrupado).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printGuiaRemisionTicketPDF(numint: number) {
        this.guiaRemisionReportService.printTicketPDF(numint, this.cia).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> COMPROBANTE DE PERCEPCION
    printComprobantePercepcionPDF(numint: number) {
        this.comprobantePercepcionReportService.printEstandarPDF(numint).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> ORDEN DE DEVOLUCION
    printOrdenDevolucionPDF(tipo: number, numint: number) {
        this.ordenDevolucionReportService.printEstandarPDF(tipo, numint, this.cia).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> COMUNICACION BAJA Y RESUMEN DIARIO
    printDetalleResumenDiarioPDF(idres: number) {
        this.comunicacionBajaResumenDiarioReportService.printDetalleResumenDiarioPDF(idres).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> ARCHIVOS COMPROBANTES
    printPorTipoDocumentoPDF(row: any, esAgrupado: boolean = false) {
        const { tipdoc, numint } = row
        switch (row.tipdoc) {
            case 1:
                this.printFormatAgrupadoFacturaPDF(3, numint, esAgrupado)
                break
            case 3:
                this.printFormatAgrupadoBoletaPDF(3, numint, esAgrupado)
                break;
            case 7:
            case 8:
                this.printFormatAgrupadoGeneralPDF(tipdoc, numint, esAgrupado)
                break
            default:
                this.printFormatAgrupadoGeneralPDF(tipdoc, numint, esAgrupado)
                break
        }
    }

    printFormatAgrupadoGeneralPDF(tipdoc: number, numint: number, agrupado: boolean) {
        this.comprobantesReportService.printFormatAgrupadoGeneralPDF(tipdoc, this.idCia, numint, agrupado).subscribe({
            next: (res) => {
                printPDF(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printFormatAgrupadoFacturaPDF(tipdoc: number, numint: number, agrupado: boolean) {
        this.comprobantesReportService.printFormatAgrupadoFacturaPDF(tipdoc, numint, this.cia, agrupado).subscribe({
            next: (res) => {
                printPDF(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printFacturaMasterPDF(numint: number) {
        this.comprobantesReportService.printFacturaMasterPDF(numint).subscribe({
            next: (res) => {
                printPDF(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printFormatAgrupadoBoletaPDF(tipdoc: number, numint: number, agrupado: boolean) {
        this.comprobantesReportService.printFormatAgrupadoBoletaPDF(tipdoc, numint, this.cia, agrupado).subscribe({
            next: (res) => {
                printPDF(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printFormatAgrupadoGuiaRemisionPDF(numint: number, agrupado: boolean) {
        this.comprobantesReportService.printFormatAgrupadoGuiaRemisionPDF(numint, this.cia, agrupado).subscribe({
            next: (res) => {
                printPDF(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printVistaPreviaPDF(dataSender: DocumentosCab, tipdoc: number, recursos: Recursos, onSuccess: (res) => void) {
        this.ventasFacturaGuiaReportService.printVistaPreviaPDF(dataSender, tipdoc, recursos).subscribe({
            next: ({ pdfRes, data }) => {
                printPDFv2(pdfRes)
                onSuccess(data)
            },
            error: (err) => {
                const mensaje = [TIPO_DOCUMENTO.NOTA_CREDITO, TIPO_DOCUMENTO.NOTA_DEBITO].includes(Number(tipdoc)) ? err.error : err.message
                errorImpresion(mensaje, result => this.alertErrorService.open(result))
            }
        })
    }
    printVentasFacturaGuiaPDF(formato:number, numint:number,cia:string,tipdoc:number) {
        this.ventasFacturaGuiaReportService.downloadVentasFacturaGuiaPDF(formato, numint, cia, tipdoc).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: () => { this.alertErrorService.mostrarModalError('Impresión de documento no disponible.') }
        })
    }
    printVentasFacturaGuiaPDFv2(tipdoc: number, id_cia: number, numint: number) {
        this.ventasFacturaGuiaReportService.downloadVentasFacturaGuiaPDFv2(tipdoc, id_cia, numint).subscribe({
            next: (res) => { printPDFv2(res) },
            error: () => { this.alertErrorService.mostrarModalError('Impresión de documento no disponible.') }
        })
    }

    printRegistroPercepcionPDF(sender: RegistroPercepcionesFiltro) {
        sender.tipo = 1
        this.reportesPercepcionService.reportRegistroPercepcion(sender).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }

        })
    }
    printRegistroPercepcionPorClientePDF(sender: RegistroPercepcionesFiltro) {
        sender.tipo = 1
        this.reportesPercepcionService.reportRegistroPercepcionPorCliente(sender).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printRegistroRegimenPercepcionPDF(sender: RegistroPercepcionesFiltro) {
        sender.tipo = 1
        this.reportesPercepcionService.reportRegistroRegimenPercepcion(sender).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }
    //-----> REPORTES

    //-----> REGISTRO DE VENTAS
    imprimirRegistroVentasDetalladoPDF(sender: RegistroVentasFiltro) {
        this.registroVentasReportService.printRegistroVentasDetalladoPDF(sender).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    imprimirRegistroVentasResumidoPDF(sender: RegistroVentasFiltro) {
        this.registroVentasReportService.printRegistroVentasResumidoPDF(sender).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> COSTO DE VENTAS
    printCostoVentasPDF(sender: CostoMargenExtractoFiltro) {
        this.costoMargenExtractoReportService.printCostoVentasPDF(sender).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> MARGEN DE UTILIDAD
    printMargenUtilidadPDF(sender: CostoMargenExtractoFiltro) {
        this.costoMargenExtractoReportService.printMargenUtilidadPDF(sender).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> EXTRACTO DE VENTAS
    printExtractoVentasPDF(sender: CostoMargenExtractoFiltro) {
        this.costoMargenExtractoReportService.printExtractoVentasPDF(sender).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> RESUMEN DE VENTAS
    printResumenVentasPDF(sender: ResumenVentasFiltro) {
        this.resumenVentasReportService.printResumenVentasPDF(sender).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> REGISTRO DE GUIAS
    printRegistroGuiasDetalladoPDF(sender: RegistroGuiasFiltro) {
        this.registroGuiasReportService.printRegistroGuiasDetalladoPDF(sender).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> REGISTRO DE GUIAS
    printRegistroGuiasResumidoPDF(sender: RegistroGuiasFiltro) {
        this.registroGuiasReportService.printRegistroGuiasResumidoPDF(sender).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }
    //-----> COMISIONES
    printComisionesPDF(id_periodo: number, resumen: boolean) {
        this.comisionesReportService.printComision(id_periodo, resumen).subscribe({
            next: (res) => {
                printPDFv2(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }
}