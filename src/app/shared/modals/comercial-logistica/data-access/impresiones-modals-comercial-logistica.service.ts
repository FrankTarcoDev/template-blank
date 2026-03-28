import { inject, Injectable } from '@angular/core';
import { AlertErrorService } from 'ng-components-tsi';
import { errorImpresion, printPDFv2 } from 'shared-tsi';
import { ModalsComercialLogisticaReportService } from './modals-comercial-logistica-report.service';

@Injectable({
    providedIn: 'root'
})

export class ImpresionesModalsComercialLogisticaService {

    private modalsComercialLogisticaReportService = inject(ModalsComercialLogisticaReportService)

    private readonly alertErrorService = inject(AlertErrorService)

    printEtiquetaPDF(etiqueta: number) {
        this.modalsComercialLogisticaReportService.printEtiquetaPDF(etiqueta).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printEtiquetasMasivoPDF(sender: { etiquetas: string[] }) {
        this.modalsComercialLogisticaReportService.printEtiquetasMasivoPDF(sender).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }
}