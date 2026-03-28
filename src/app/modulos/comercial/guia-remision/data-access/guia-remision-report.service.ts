import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GuiaRemisionFiltro } from '../models/guia-remision-filtro.model';
import { urlReport } from '../../../../shared/utils/general/url';
import { ApiReportService } from '../../../../shared/data-access/api-report.service';
import { MAX_LENGTH_REGISTROS_EXCEL } from '@shared/utils/general/constantes';

const baseUrl = `${urlReport}/guia-remision`

@Injectable({
    providedIn: 'root'
})

export class GuiaRemisionReportService {

    private apiReport = inject(ApiReportService)

    printEstandarPDF(numint: number, cia: string, agrupado: boolean): Observable<Blob> {
        const params = new HttpParams()
            .set('cia', cia)
            .set('agrupado', agrupado)
        return this.apiReport.get(`${baseUrl}/${numint}/report/public/default.pdf`, params)
    }

    printTicketPDF(numint: number, cia: string): Observable<Blob> {
        const params = new HttpParams()
            .set('cia', cia)
        return this.apiReport.get(`${baseUrl}/${numint}/report/public/format-ticket-1.pdf`, params)
    }

    downloadGuiaRemisionExcel(sender: GuiaRemisionFiltro): Observable<Blob> {
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codsuc', sender.codsuc)
            .set('codven', sender.codven)
            .set('codmot', sender.codmot)
            .set('estadoSunat', sender.estadoSunat)
            .set('codcli', sender.codcli)
            .set('limit', MAX_LENGTH_REGISTROS_EXCEL)
            .set('offset', 0)
        return this.apiReport.get(`${urlReport}/consultas/guia-remision/excel.xlsx`, params)
    }
}
