import { inject, Injectable } from '@angular/core';
import { AlertErrorService } from 'ng-components-tsi';
import { SesionService } from 'core-tsi';
import { errorImpresion, printPDFv2 } from 'shared-tsi';
import { OrdenCompraReportService } from '../../orden-compra/data-access/orden-compra-report.service';
import { RequerimientoCompraReportService } from '../../requerimiento-compra/data-access/requerimiento-compra-report.service';
import { GuiaInternaServiciosDespachoReportService } from '../../guia-interna-servicios-despacho/data-access/guia-interna-servicios-despacho-report.service';
import { GuiaInternaServiciosDespachoResponse } from '../../guia-interna-servicios-despacho/models/guia-interna-servicios-despacho-response.model';
import { TomaInventarioReportService } from '../../toma-inventario/data-access/toma-inventario-report.service';
import { ReportesLogisticaService } from 'modulos/logistica/reportes/data-access/reportes-logistica.service';
import { EtiquetasActivasClasesFiltro, GuiaRemisionCanjeadasTransitoFiltro, IngresoSalidaMotivosPorMotivoFiltro, ResumenIngresoSalidaMotivosStockValorizadoAlmacenFiltro, StockMensualFamiliaKardexUnidadesFisicasFiltro, ValorizacionInventariosKardexFiltro } from 'modulos/logistica/reportes/models/reportes-logistica-filtro.model';

@Injectable({
    providedIn: 'root'
})

export class ImpresionesLogisticaService {

    private ordenCompraReportService = inject(OrdenCompraReportService)
    private requerimientoCompraReportService = inject(RequerimientoCompraReportService)
    private guiaInternaServiciosDespachoReportService = inject(GuiaInternaServiciosDespachoReportService)
    private tomaInventarioReportService = inject(TomaInventarioReportService)
    private reportesLogisticaService = inject(ReportesLogisticaService)

    private readonly alertErrorService = inject(AlertErrorService)
    private readonly sesion = inject(SesionService)
    private readonly cia = this.sesion.getCia()

    //-----> ORDEN DE COMPRA
    printOrdenCompraPDF(formato: number, numint: number) {
        this.ordenCompraReportService.printEstandarPDF(formato, numint, this.cia).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printOrdenCompraSaldosPDF(numint: number) {
        this.ordenCompraReportService.printSaldosPDF(numint).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> REQUERIMIENTO DE COMPRA
    printRequerimientoCompraPDF(formato: number, numint: number) {
        this.requerimientoCompraReportService.printEstandarPDF(formato, numint, this.cia).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> GUIA INTERNA
    printGuiaInternaPDF(formato: number, numint: number) {
        this.guiaInternaServiciosDespachoReportService.printGuiaInternaEstandarPDF(formato, numint, this.cia).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> GUIA INTERNA SERVICIOS
    printGuiaInternaServiciosPDF(numint: number) {
        this.guiaInternaServiciosDespachoReportService.printGuiaInternaServiciosEstandarPDF(numint, this.cia).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> GUIA INTERNA DESPACHO
    printGuiaInternaDespachoPDF(numint: number) {
        this.guiaInternaServiciosDespachoReportService.printGuiaInternaDespachoEstandarPDF(numint, this.cia).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> ETIQUETAS
    printEtiquetasPDF(data: GuiaInternaServiciosDespachoResponse[]) {
        this.guiaInternaServiciosDespachoReportService.printEtiquetasPDF(data).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> TOMA INVENTARIO
    printTomaInventarioPDF(formato: number, numint: number) {
        this.tomaInventarioReportService.printEstandarPDF(formato, numint, this.cia).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printTomaInventarioDiferenciasPDF(numint: number, tipo: number) {
        this.tomaInventarioReportService.printDiferenciasPDF(numint, tipo, 'N', 'S', 2, 3).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> REPORTES GENERAL
    printStockFamiliaCostosPDF(sender: StockMensualFamiliaKardexUnidadesFisicasFiltro, isConCosto: boolean = false) {
        this.reportesLogisticaService.printStockFamiliaCostosPDF(sender, isConCosto).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printKardexValorizadoPDF(sender: StockMensualFamiliaKardexUnidadesFisicasFiltro) {
        this.reportesLogisticaService.printKardexValorizadoPDF(sender).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printValorizacionInventariosKardexPDF(sender: ValorizacionInventariosKardexFiltro) {
        this.reportesLogisticaService.printValorizacionInventariosKardexPDF(sender).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printIngresosSalidasMotivoPDF(sender: IngresoSalidaMotivosPorMotivoFiltro) {
        this.reportesLogisticaService.printIngresosSalidasMotivoPDF(sender).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printGuiasRemisionCanjeadasPDF(sender: GuiaRemisionCanjeadasTransitoFiltro) {
        this.reportesLogisticaService.printGuiasRemisionCanjeadasPDF(sender).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printEtiquetasActivasClasesPDF(sender: EtiquetasActivasClasesFiltro) {
        this.reportesLogisticaService.printEtiquetasActivasClasesPDF(sender).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printResumenIngresoSalidaMotivosPDF(sender: ResumenIngresoSalidaMotivosStockValorizadoAlmacenFiltro) {
        this.reportesLogisticaService.printResumenIngresoSalidaMotivosPDF(sender).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printResumenStockValorizadoAlmacenPDF(sender: ResumenIngresoSalidaMotivosStockValorizadoAlmacenFiltro) {
        this.reportesLogisticaService.printResumenStockValorizadoAlmacenPDF(sender).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printKardexUnidadesFisicasPDF(sender: StockMensualFamiliaKardexUnidadesFisicasFiltro) {
        this.reportesLogisticaService.printKardexUnidadesFisicasPDF(sender).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printGuiaTransitoPDF(sender: GuiaRemisionCanjeadasTransitoFiltro) {
        this.reportesLogisticaService.printGuiaTransitoPDF(sender).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }
}