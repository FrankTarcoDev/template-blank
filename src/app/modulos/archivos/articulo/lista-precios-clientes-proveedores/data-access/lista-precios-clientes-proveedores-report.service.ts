import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { HttpParams } from '@angular/common/http';
import { MaestroArticulosListaPrecioFiltro } from '../models/maestro-articulos-lista-precio-filtro.model';

@Injectable({
    providedIn: 'root'
})

export class ListaPreciosClientesProveedoresReportService {

    private apiReport = inject(ApiReportService)

    downloadListaPreciosExcel(codtit: number, tipinv: number, codart: string, descri: string, codpro: string): Observable<Blob> {
        const params = new HttpParams()
            .set('codart', codart ? `%${codart}%` : '%%')
            .set('descri', descri ? `%${descri}%` : '%%')
            .set('codpro', codpro ? codpro : '')
        return this.apiReport.get(`${urlReport}/lista-precios/${codtit}/${tipinv}/exporta-lprecios`, params)
    }

    downloadMaestroArticulosListaPreciosExcel(sender: MaestroArticulosListaPrecioFiltro): Observable<Blob> {
        const params = new HttpParams()
            .set('tipinv', sender.tipinv ?? '')
            .set('clase', sender.clase ?? '')
            .set('codtit', sender.codtit ?? '')
            .set('codpro', sender.codpro ? sender.codpro : -1)
            .set('vencom', sender.vencom ?? '')
            .set('clase2', sender.clase2 ?? '')
            .set('clase3', sender.clase3 ?? '')
            .set('clase4', sender.clase4 ?? '')
            .set('clase5', sender.clase5 ?? '')
            .set('clase6', sender.clase6 ?? '')
        return this.apiReport.get(`${urlReport}/articulo/buscar_to_import_in_lprice/exportar-excel`, params)
    }
}