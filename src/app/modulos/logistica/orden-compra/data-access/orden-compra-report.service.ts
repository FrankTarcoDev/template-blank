import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlReport } from '../../../../shared/utils/general/url';
import { ApiReportService } from '../../../../shared/data-access/api-report.service';
import { OrdenCompraFiltro } from '../models/orden-compra-filtro.model';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlReport}/orden-compra`

@Injectable({
    providedIn: 'root'
})

export class OrdenCompraReportService {

    private apiReport = inject(ApiReportService)

    printEstandarPDF(formato: number, numint: number, cia: string): Observable<Blob> {
        const params = new HttpParams().set('cia', cia)
        return this.apiReport.get(`${baseUrl}/${numint}/report/public/format-${formato}.pdf`, params, API_MESSAGE.PRINT_ORDEN_COMPRA)
    }

    printSaldosPDF(numint: number): Observable<Blob> {
        return this.apiReport.get(`${urlReport}/reporte-saldos/${numint}/default`, null, API_MESSAGE.PRINT_SALDOS_ORDEN_COMPRA)
    }

    downloadOrdenCompraExcel(sender: OrdenCompraFiltro): Observable<Blob> {
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codsuc', sender.codsuc)
            .set('codven', sender.codven)
            .set('destin', sender.destin)
            .set('lugemi', sender.lugemi)
            .set('codcli', sender.codcli)
            .set('limit', -1)
            .set('offset', 0)
        return this.apiReport.get(`${urlReport}/consultas/orden-compra/excel.xlsx`, params, API_MESSAGE.DOWNLOAD_ORDEN_COMPRA)
    }
}