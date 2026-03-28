import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OrdenDevolucionFiltro } from '../models/orden-devolucion-filtro.model';
import { urlReport } from '../../../../shared/utils/general/url';
import { ApiReportService } from '../../../../shared/data-access/api-report.service';
import { MAX_LENGTH_REGISTROS_EXCEL } from '@shared/utils/general/constantes';

const baseUrl = `${urlReport}/orden-devolucion`

@Injectable({
    providedIn: 'root'
})

export class OrdenDevolucionReportService {

    private apiReport = inject(ApiReportService)

    printEstandarPDF(formato: number, numint: number, cia: string): Observable<Blob> {
        const endpoint = (formato == 1 || formato == 3) ? 'format-default.pdf' : 'format-default-codadd.pdf'
        const params = new HttpParams().set('cia', cia)
        return this.apiReport.get(`${baseUrl}/${numint}/report/public/${endpoint}`, params)
    }

    downloadOrdenDevolucionExcel(sender: OrdenDevolucionFiltro): Observable<Blob> {
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codsuc', sender.codsuc)
            .set('codven', sender.codven)
            .set('codmot', sender.lugemi)
            .set('codcli', sender.codcli)
            .set('limit', MAX_LENGTH_REGISTROS_EXCEL)
            .set('offset', 0)
        return this.apiReport.get(`${urlReport}/consultas/orden-devolucion/excel.xlsx`, params)
    }
}
