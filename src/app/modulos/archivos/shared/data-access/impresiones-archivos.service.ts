import { inject, Injectable } from '@angular/core';
import { AlertErrorService } from 'ng-components-tsi';
import { downloadDocument, errorImpresion, printPDFv2 } from 'shared-tsi';
import { ArticuloExoneradoIscReportService } from '@archivos/articulo/articulos-exonerados-isc/data-access/articulo-exonerado-isc-report.service';
import { KanbanReportService } from '@archivos/articulo/kanban/data-access/kanban-report.service';

@Injectable({
    providedIn: 'root'
})

export class ImpresionesArchivosService {

    private kanbanReportService = inject(KanbanReportService)

    //\\RECURSOS
    private readonly alertErrorService = inject(AlertErrorService)

    printDetalleKanbanPDF(codkan: string, codkanDesc: string, tipinv: number, tipinvDesc: string, codalm: number, codalmDesc: string) {
        this.kanbanReportService.printDetalleKanbanPDF(codkan, codkanDesc, tipinv, tipinvDesc, codalm, codalmDesc).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    printPedidoKanbanPDF(codkan: string, codkanDesc: string, tipinv: number, tipinvDesc: string, codalm: number, codalmDesc: string) {
        this.kanbanReportService.printPedidoKanbanPDF(codkan, codkanDesc, tipinv, tipinvDesc, codalm, codalmDesc).subscribe({
            next: (res) => { printPDFv2(res) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }
}