import { inject, Injectable } from '@angular/core';
import { AlertErrorService } from 'ng-components-tsi';
import { downloadDocument, errorImpresion } from 'shared-tsi';
import { ArticuloExoneradoIscReportService } from '@archivos/articulo/articulos-exonerados-isc/data-access/articulo-exonerado-isc-report.service';
import { KanbanReportService } from '@archivos/articulo/kanban/data-access/kanban-report.service';
import { ListaPreciosClientesProveedoresReportService } from '@archivos/articulo/lista-precios-clientes-proveedores/data-access/lista-precios-clientes-proveedores-report.service';
import { MaestroArticulosListaPrecioFiltro } from '@archivos/articulo/lista-precios-clientes-proveedores/models/maestro-articulos-lista-precio-filtro.model';

@Injectable({
    providedIn: 'root'
})

export class DescargasArchivosService {

    private listaPreciosClientesProveedoresReportService = inject(ListaPreciosClientesProveedoresReportService)
    private articuloExoneradoIscReportService = inject(ArticuloExoneradoIscReportService)
    private kanbanReportService = inject(KanbanReportService)

    //\\RECURSOS
    private readonly alertErrorService = inject(AlertErrorService)

    downloadListaPreciosExcel(codtit: number, tipinv: number, codart: string, descri: string, codpro: string, nombre: string) {
        this.listaPreciosClientesProveedoresReportService.downloadListaPreciosExcel(codtit, tipinv, codart, descri, codpro).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadMaestroArticulosListaPreciosExcel(sender: MaestroArticulosListaPrecioFiltro, nombre: string) {
        this.listaPreciosClientesProveedoresReportService.downloadMaestroArticulosListaPreciosExcel(sender).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadArticuloIscExcel(descri: string, nombre: string) {
        this.articuloExoneradoIscReportService.downloadArticuloIscExcel(descri).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }

    downloadFormatoDetalleKanbanExcel(codkan: string, tipinv: number, codalm: number, nombre, soloFormato?: boolean) {
        this.kanbanReportService.downloadFormatoDetalleExcel(codkan, tipinv, codalm, soloFormato).subscribe({
            next: (res) => { downloadDocument(res, nombre) },
            error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
        })
    }
}