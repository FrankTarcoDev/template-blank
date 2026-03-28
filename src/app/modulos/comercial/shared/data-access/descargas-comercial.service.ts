import { inject, Injectable } from '@angular/core';
import { AlertErrorService, AlertService, ToastService } from 'ng-components-tsi';
import { SesionService } from 'core-tsi';
import { CotizacionReportService } from '../../cotizacion/data-access/cotizacion-report.service';
import { OrdenPedidoReportService } from '../../orden-pedido/data-access/orden-pedido-report.service';
import { GuiaRemisionReportService } from '../../guia-remision/data-access/guia-remision-report.service';
import { VentasFacturaGuiaReportService } from '../../ventas-factura-guia/data-access/ventas-factura-guia-report.service';
import { ComprobantePercepcionReportService } from '../../percepcion/comprobante-percepcion/data-access/comprobante-percepcion-report.service';
import { OrdenDevolucionReportService } from '../../orden-devolucion/data-access/orden-devolucion-report.service';
import { SeguimientoFiltro } from '../models/seguimiento-filtro.model';
import { downloadDocument, errorImpresion, printPDF } from 'shared-tsi';
import { CotizacionFiltro } from '../../cotizacion/models/cotizacion-filtro.model';
import { OrdenPedidoFiltro } from '../../orden-pedido/models/orden-pedido-filtro.model';
import { GuiaRemisionFiltro } from '../../guia-remision/models/guia-remision-filtro.model';
import { VentasFacturaGuiaFiltro } from '../../ventas-factura-guia/models/ventas-factura-guia-filtro.model';
import { firstValueFrom, Observable } from 'rxjs';
import { SharedComercialService } from './shared-comercial.service';
import { ComprobantesReportService } from '../../../../shared/modulos/comercial-logistica/data-access/comprobantes-report.service';
import { SunatReportService } from '@shared/modulos/comercial-logistica/data-access/sunat-report.service';
import { RegistroPercepcionesFiltro } from '@comercial/percepcion/reportes/registro-percepciones/models/registro-percepciones-filtro.model';
import { ReportesPercepcionService } from '@comercial/percepcion/reportes/registro-percepciones/data-access/reportes-percepcion.service';
import { RegistroVentasFiltro } from '@comercial/reportes/registro-ventas/models/registro-ventas-filtro.model';
import { CostoMargenExtractoFiltro } from '@comercial/reportes/costo-margen-extracto/models/costo-margen-extracto-filtro.model';
import { RegistroGuiasFiltro } from '@comercial/reportes/registro-guias/models/registro-guias-filtro.model';
import { CostoMargenExtractoReportService } from '@comercial/reportes/costo-margen-extracto/data-access/costo-margen-extracto-report.service';
import { RegistroGuiasReportService } from '@comercial/reportes/registro-guias/data-access/registro-guias-report.service';
import { RegistroVentasReportService } from '@comercial/reportes/registro-ventas/data-access/registro-ventas-report.service';

@Injectable({
    providedIn: 'root'
})

export class DescargasComercialService {

    private sharedComercialService = inject(SharedComercialService)
    private cotizacionReportService = inject(CotizacionReportService)
    private ordenPedidoReportService = inject(OrdenPedidoReportService)
    private guiaRemisionReportService = inject(GuiaRemisionReportService)
    private ventasFacturaGuiaReportService = inject(VentasFacturaGuiaReportService)
    private comprobantePercepcionReportService = inject(ComprobantePercepcionReportService)
    private ordenDevolucionReportService = inject(OrdenDevolucionReportService)
    private reportesPercepcionService = inject(ReportesPercepcionService)
    private registroVentasReportService = inject(RegistroVentasReportService)
    private costoMargenExtractoReportService = inject(CostoMargenExtractoReportService)
    private registroGuiasReportService = inject(RegistroGuiasReportService)

    //\\ COMPROBANTES
    private comprobantesReportService = inject(ComprobantesReportService)
    private sunatReportService = inject(SunatReportService)

    //\\RECURSOS
    private readonly toast = inject(ToastService)
    private readonly alertErrorService = inject(AlertErrorService)
    private readonly sesion = inject(SesionService)
    private readonly alertService = inject(AlertService)

    private get cia () {
        return this.sesion.getCia()
    }

    private get idCia () {
        return this.sesion.getIdCia()
    }

    //-----> COMPARTIDO
    downloadExcelSeguimientoDocumento(sender: SeguimientoFiltro, nombre: string) {
        this.sharedComercialService.downloadExcelSeguimientoDocumento(sender).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> COTIZACIONES
    downloadCotizacionesExcel(sender: CotizacionFiltro, nombre: string) {
        this.cotizacionReportService.downloadCotizacionesExcel(sender).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadCotizacionPDF(numint: number, nombre: string) {
        this.cotizacionReportService.printEstandarPDF(numint, this.cia).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
                printPDF(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadCotizacionFormatoBlancoDetalleExcel(nombre: string) {
        this.cotizacionReportService.downloadFormatoBlancoDetalleExcel().subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }


    //-----> ORDEN DE PEDIDO
    downloadOrdenPedidoExcel(sender: OrdenPedidoFiltro, isPaginado: boolean, nombre: string) {
        this.ordenPedidoReportService.downloadOrdenPedidoExcel(sender, isPaginado).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadOrdenPedidoPDF(tipo: number, numint: number, nombre: string) {
        this.ordenPedidoReportService.printEstandarPDF(tipo, numint, this.cia).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
                printPDF(res)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadOrdenPedidoFormatoBlancoEstandarExcel(nombre: string) {
        this.ordenPedidoReportService.downloadFormatoBlancoEstandarExcel().subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadOrdenPedidoFormatoBlancoExtendidoExcel(nombre: string) {
        this.ordenPedidoReportService.downloadFormatoBlancoExtendidoExcel().subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> GUIA DE REMISION
    downloadGuiaRemisionExcel(sender: GuiaRemisionFiltro, nombre: string) {
        this.guiaRemisionReportService.downloadGuiaRemisionExcel(sender).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadFormatoAgrupadoGuiaRemisionPDF(numint: number, cia: string, agrupado: boolean, nombre: string) {
        this.comprobantesReportService.printFormatAgrupadoGuiaRemisionPDF(numint, cia, agrupado).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: () => { this.toast.warning('Advertencia', 'No hay resultados.') }
        })
    }

    //-----> COMPROBANTE DE VENTAS Y FACTURAS GUIAS
    downloadVentasFacturaGuiaExcel(sender: VentasFacturaGuiaFiltro, nombre: string) {
        this.ventasFacturaGuiaReportService.downloadVentasFacturaGuiaExcel(sender).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> COMPROBANTE DE PERCEPCION
    downloadComprobantePercepcionPDF(numint: number, nombre: string) {
        this.comprobantePercepcionReportService.downloadEstandarPDF(numint).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> ORDEN DE DEVOLUCION
    downloadOrdenDevolucionExcel(sender: OrdenPedidoFiltro, nombre: string) {
        this.ordenDevolucionReportService.downloadOrdenDevolucionExcel(sender).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> ARCHIVOS COMPROBANTES
    downloadXMLZipPorDocumento(tipdoc: number, numint: number, title: string) {
        const xmlMap: Record<number, () => Observable<Blob>> = {
            1: () => this.sunatReportService.downloadXMLGeneralZip(this.idCia, numint),
            3: () => this.sunatReportService.downloadXMLGeneralZip(this.idCia, numint),
            7: () => this.sunatReportService.downloadXMLGeneralZip(this.idCia, numint),
            8: () => this.sunatReportService.downloadXMLGeneralZip(this.idCia, numint),
            20: () => this.sunatReportService.downloadXMLGeneralZip(this.idCia, numint),
            102: () => this.sunatReportService.downloadXMLGeneralZip(this.idCia, numint),
            41: () => this.sunatReportService.downloadXMLPercepcionZip(numint),
            799: () => this.sunatReportService.downloadXMLResumenDiarioZip(numint),
            801: () => this.sunatReportService.downloadXMLComunicacionBajaZip(numint)
        }
        const servicio$ = xmlMap[tipdoc]?.()
        servicio$.subscribe({
            next: (res) => downloadDocument(res, `${title}_XML.zip`),
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadCDRZipPorDocumento(tipdoc: number, numint: number, title: string) {
        const cdrMap: Record<number, () => Observable<Blob>> = {
            1: () => this.sunatReportService.downloadCDRGeneralZip(this.idCia, numint),
            3: () => this.sunatReportService.downloadCDRGeneralZip(this.idCia, numint),
            7: () => this.sunatReportService.downloadCDRGeneralZip(this.idCia, numint),
            8: () => this.sunatReportService.downloadCDRGeneralZip(this.idCia, numint),
            20: () => this.sunatReportService.downloadCDRGeneralZip(this.idCia, numint),
            102: () => this.sunatReportService.downloadCDRGeneralZip(this.idCia, numint),
            41: () => this.sunatReportService.downloadCDRPercepcionZip(numint),
            799: () => this.sunatReportService.downloadCDRResumenDiarioZip(numint),
            801: () => this.sunatReportService.downloadCDRComunicacionBajaZip(numint)
        }
        const servicio$ = cdrMap[tipdoc]?.()
        servicio$.subscribe({
            next: (res) => downloadDocument(res, `${title}_CDR.zip`),
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    async downloadXMLZip(numint: number, title: string, noAlerta?: boolean) {
        try {
            const res = await firstValueFrom(this.sunatReportService.downloadXMLGeneralZip(this.idCia, numint))
            downloadDocument(res, title)
        } catch {
            if (noAlerta) return
            this.toast.warning('Advertencia', 'No hay resultados.')
        }
    }

    async downloadCDRZip(numint: number, title: string, noAlerta?: boolean) {
        try {
            const res = await firstValueFrom(this.sunatReportService.downloadCDRGeneralZip(this.idCia, numint))
            downloadDocument(res, title)
        } catch {
            if (noAlerta) return
            this.toast.warning('Advertencia', 'No hay resultados.')
        }
    }

    async downloadFormatoAgrupadoGeneralPDF(tipdoc: number, numint: number, agrupado: boolean, nombre: string, noAlerta?: boolean) {
        try {
            const res = await firstValueFrom(this.comprobantesReportService.printFormatAgrupadoGeneralPDF(tipdoc, this.idCia, numint, agrupado))
            downloadDocument(res, nombre)
        } catch {
            if (noAlerta) return
            this.toast.warning('Advertencia', 'No hay resultados.')
        }
    }

    async downloadFormatoAgrupadoFacturaPDF(tipdoc: number, numint: number, agrupado: boolean, nombre: string, noAlerta?: boolean) {
        try {
            const res = await firstValueFrom(this.comprobantesReportService.printFormatAgrupadoFacturaPDF(tipdoc, numint, this.cia, agrupado))
            downloadDocument(res, nombre)
        } catch {
            if (noAlerta) return
            this.toast.warning('Advertencia', 'No hay resultados.')
        }
    }

    async downloadFormatoAgrupadoBoletaPDF(tipdoc: number, numint: number, agrupado: boolean, nombre: string, noAlerta?: boolean) {
        try {
            const res = await firstValueFrom(this.comprobantesReportService.printFormatAgrupadoBoletaPDF(tipdoc, numint, this.cia, agrupado))
            downloadDocument(res, nombre)
        } catch {
            if (noAlerta) return
            this.toast.warning('Advertencia', 'No hay resultados.')
        }
    }

    downloadRegistroPercepcionExcel(sender: RegistroPercepcionesFiltro, nombre: string) {
        sender.tipo = 2
        this.reportesPercepcionService.reportRegistroPercepcion(sender).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadRegistroPercepcionPorClienteExcel(sender: RegistroPercepcionesFiltro, nombre: string) {
        sender.tipo = 2
        this.reportesPercepcionService.reportRegistroPercepcionPorCliente(sender).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadRegistroRegimenPercepcionExcel(sender: RegistroPercepcionesFiltro, nombre: string) {
        sender.tipo = 2
        this.reportesPercepcionService.reportRegistroRegimenPercepcion(sender).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }
    //-----> CONSULTAS -  REPORTES

    //-----> REGISTRO DE VENTAS
    descargarRegistroVentasEstandarExcel(sender: RegistroVentasFiltro, nombre: string) {
        this.registroVentasReportService.downloadRegistroVentasEstandarExcel(sender).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    descargarRegistroVentasExtendidoExcel(sender: RegistroVentasFiltro, nombre: string) {
        this.registroVentasReportService.downloadRegistroVentasExtendidoExcel(sender).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }
     descargarRegistroVentasProyectoExcel(sender: RegistroVentasFiltro, nombre: string) {
        this.registroVentasReportService.downloadRegistroVentasProyectoExcel(sender).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> COSTO DE VENTAS
    downloadCostoVentasExcel(sender: CostoMargenExtractoFiltro, nombre: string) {
        this.costoMargenExtractoReportService.downloadCostoVentasExcel(sender).subscribe({
            next: (res) => {
                this.alertService.showWarningAlert('No hay resultados')
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> MARGEN DE UTILIDAD
    downloadMargenUtilidadExcel(sender: CostoMargenExtractoFiltro, nombre: string) {
        this.costoMargenExtractoReportService.downloadMargenUtilidadExcel(sender).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> EXTRACTO DE VENTAS
    downloadExtractoVentasExcel(sender: CostoMargenExtractoFiltro, nombre: string) {
        this.costoMargenExtractoReportService.downloadExtractoVentasExcel(sender).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    //-----> REGISTRO DE GUIAS
    downloadRegistroGuiasExcel(sender: RegistroGuiasFiltro, nombre: string) {
        this.registroGuiasReportService.downloadRegistroGuiasExcel(sender).subscribe({
            next: (res) => {
                downloadDocument(res, nombre)
            },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }
}