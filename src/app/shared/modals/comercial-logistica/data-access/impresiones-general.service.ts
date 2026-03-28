import { inject, Injectable } from '@angular/core';
import { AlertErrorService } from 'ng-components-tsi';
import { SesionService } from 'core-tsi';
import { errorImpresion, printPDFv2 } from 'shared-tsi';
import { ImpresionesGeneralReportService } from './impresiones-general-report.service';

@Injectable({
    providedIn: 'root'
})

export class ImpresionesGeneralService {

    private impresionesGeneralReportService = inject(ImpresionesGeneralReportService)
    //\\RECURSOS
    private readonly alertErrorService = inject(AlertErrorService)
    private readonly sesion = inject(SesionService)
    private readonly cia = this.sesion.getCia()

    // ORDEN PRODUCCIÓN
    printOrdenProduccionEstandarPDF(formato: number, numint: number) {
        this.impresionesGeneralReportService.printOrdenProduccionEstandarPDF(formato, numint, this.cia).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printOrdenProduccionMaterialesPDF(numint: number) {
        this.impresionesGeneralReportService.printOrdenProduccionMaterialesPDF(numint).subscribe({
            next: (res) => printPDFv2(res),
            error: (err) => errorImpresion(err?.error, result => this.alertErrorService.open(result))
        })
    }

    // GUÍA RECEPCIÓN
    printGuiaRecepcionEstandarPDF(numint: number) {
        this.impresionesGeneralReportService.printGuiaRecepcionEstandarPDF(numint).subscribe({
            next: (res) => printPDFv2(res),
            error: (err) => errorImpresion(err?.error, result => this.alertErrorService.open(result))
        })
    }

    // GUÍA PRODUCCIÓN
    printGuiaInternaProduccionEstandarPDF(numint: number) {
        this.impresionesGeneralReportService.printGuiaInternaProduccionEstandarPDF(numint, this.cia).subscribe({
            next: (res) => printPDFv2(res),
            error: (err) => errorImpresion(err?.error, result => this.alertErrorService.open(result))
        })
    }
    // DOCUMENTO IMPORTACIÓN
    printDocumentoImportacionEstandarPDF(formato: number, numint: number) {
        this.impresionesGeneralReportService.printDocumentoImportacionEstandarPDF(formato, numint, this.cia).subscribe({
            next: (res) => printPDFv2(res),
            error: (err) => errorImpresion(err?.error, result => this.alertErrorService.open(result))
        })
    }

    // ORDEN COMPRA IMPORTACIÓN
    printOrdenCompraImportacionEstandarPDF(numint: number) {
        this.impresionesGeneralReportService.printOrdenCompraImportacionEstandarPDF(numint, this.cia).subscribe({
            next: (res) => printPDFv2(res),
            error: (err) => errorImpresion(err?.error, result => this.alertErrorService.open(result))
        })
    }

    // CONTRATOS
    printContratoEstandarPDF(numint: number) {
        this.impresionesGeneralReportService.printContratoEstandarPDF(numint).subscribe({
            next: (res) => printPDFv2(res),
            error: (err) => errorImpresion(err?.error, result => this.alertErrorService.open(result))
        })
    }

    //REQ RENDICIÓN
    printReqRendicionEstandarPDF(numint: number) {
        this.impresionesGeneralReportService.printReqRendicionEstandarPDF(numint).subscribe({
            next: (res) => printPDFv2(res),
            error: (err) => errorImpresion(err?.error, result => this.alertErrorService.open(result))
        })
    }
}