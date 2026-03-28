import { inject, Injectable } from '@angular/core';
import { AlertErrorService } from 'ng-components-tsi';
import { downloadDocument, errorImpresion } from 'shared-tsi';
import { RequerimientoCompraReportService } from '../../requerimiento-compra/data-access/requerimiento-compra-report.service';
import { RequerimientoCompraFiltro } from '../../requerimiento-compra/models/requerimiento-compra-filtro.model';
import { OrdenCompraReportService } from '../../orden-compra/data-access/orden-compra-report.service';
import { OrdenCompraFiltro } from '../../orden-compra/models/orden-compra-filtro.model';
import { GuiaInternaServiciosDespachoReportService } from '../../guia-interna-servicios-despacho/data-access/guia-interna-servicios-despacho-report.service';
import { TomaInventarioReportService } from '../../toma-inventario/data-access/toma-inventario-report.service';
import { ReportesLogisticaService } from 'modulos/logistica/reportes/data-access/reportes-logistica.service';
import { GuiaRemisionCanjeadasTransitoFiltro, IngresoSalidaMotivosPorMotivoFiltro, ResumenIngresoSalidaMotivosStockValorizadoAlmacenFiltro, StockMensualFamiliaKardexUnidadesFisicasFiltro } from 'modulos/logistica/reportes/models/reportes-logistica-filtro.model';

@Injectable({
    providedIn: 'root'
})

export class DescargasLogisticaService {

    private ordenCompraReportService = inject(OrdenCompraReportService)
    private requerimientoCompraReportService = inject(RequerimientoCompraReportService)
    private guiaInternaServiciosDespachoReportService = inject(GuiaInternaServiciosDespachoReportService)
    private tomaInventarioReportService = inject(TomaInventarioReportService)
    private reportesLogisticaService = inject(ReportesLogisticaService)

    //\\RECURSOS
    private readonly alertErrorService = inject(AlertErrorService)

    //-----> REQUERIMIENTO DE COMPRA
    downloadRequerimientosCompraExcel(sender: RequerimientoCompraFiltro, nombre: string) {
        this.requerimientoCompraReportService.downloadRequerimientosCompraExcel(sender).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> ORDEN DE COMPRA
    downloadOrdenCompraExcel(sender: OrdenCompraFiltro, nombre: string) {
        this.ordenCompraReportService.downloadOrdenCompraExcel(sender).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> GUIA INTERNA Y DESPACHO
    downloadGuiaInternaDespachoExcel(sender: OrdenCompraFiltro, nombre: string) {
        this.guiaInternaServiciosDespachoReportService.downloadGuiaInternaDespachoExcel(sender).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> GUIA INTERNA POR SERVICIOS
    downloadGuiaInternaServiciosExcel(sender: OrdenCompraFiltro, nombre: string) {
        this.guiaInternaServiciosDespachoReportService.downloadGuiaInternaServiciosExcel(sender).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> TOMA DE INVENTARIO
    downloadInventarioAperturaExcel(numint: number, nombre: string) {
        this.tomaInventarioReportService.downloadInventarioAperturaExcel(numint).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadInventarioMensualExcel(numint: number, nombre: string) {
        this.tomaInventarioReportService.downloadInventarioMensualExcel(numint).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    exportFormatoDetalleExcel(nombre: string, numint?: number) {
        this.tomaInventarioReportService.exportFormatoDetalleExcel(numint).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> REPORTES GENERAL
    downloadStockFamiliaCostosExcel(sender: StockMensualFamiliaKardexUnidadesFisicasFiltro, nombre: string, isConCosto: boolean = false) {
        this.reportesLogisticaService.downloadStockFamiliaCostosExcel(sender, isConCosto).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadKardexValorizadoExcel(sender: StockMensualFamiliaKardexUnidadesFisicasFiltro, nombre: string, isEstandar: boolean = false) {
        this.reportesLogisticaService.downloadKardexValorizadoExcel(sender, isEstandar).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadIngresosSalidasMotivoExcel(sender: IngresoSalidaMotivosPorMotivoFiltro, nombre: string) {
        this.reportesLogisticaService.downloadIngresosSalidasMotivoExcel(sender).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadGuiasRemisionCanjeadasExcel(sender: GuiaRemisionCanjeadasTransitoFiltro, nombre: string) {
        this.reportesLogisticaService.downloadGuiasRemisionCanjeadasExcel(sender).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadResumenIngresoSalidaMotivosExcel(sender: ResumenIngresoSalidaMotivosStockValorizadoAlmacenFiltro, nombre: string) {
        this.reportesLogisticaService.downloadResumenIngresoSalidaMotivosExcel(sender).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadKardexUnidadesFisicasExcel(sender: StockMensualFamiliaKardexUnidadesFisicasFiltro, nombre: string) {
        this.reportesLogisticaService.downloadKardexUnidadesFisicasExcel(sender).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadGuiaTransitoExcel(sender: GuiaRemisionCanjeadasTransitoFiltro, nombre: string) {
        this.reportesLogisticaService.downloadGuiaTransitoExcel(sender).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }
}