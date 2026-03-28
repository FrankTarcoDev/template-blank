import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlReport } from '../../../../shared/utils/general/url';
import { ApiReportService } from '../../../../shared/data-access/api-report.service';
import { RequerimientoCompraFiltro } from '../models/requerimiento-compra-filtro.model';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlReport}/requerimiento-compra`

@Injectable({
    providedIn: 'root'
})

export class RequerimientoCompraReportService {

    private apiReport = inject(ApiReportService)

    printEstandarPDF(formato: number, numint: number, cia: string): Observable<Blob> {
        const baseUrlFinal =
            formato == 3 ? `${baseUrl}/${numint}/v2/default` :
                `${baseUrl}/${numint}/report/public/format-${formato}.pdf`

        const params = formato != 3 ? new HttpParams().set('cia', cia) : null

        return this.apiReport.get(baseUrlFinal, params, API_MESSAGE.PRINT_REQUERIMIENTO_COMPRA)
    }

    downloadRequerimientosCompraExcel(sender: RequerimientoCompraFiltro): Observable<Blob> {
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codsuc', sender.codsuc)
            .set('codven', sender.codven)
            .set('lugemi', sender.lugemi)
            .set('codcli', sender.codcli)
            .set('limit', -1)
            .set('offset', 0)
        return this.apiReport.get(`${urlReport}/consultas/reque-compra/excel.xlsx`, params, API_MESSAGE.DOWNLOAD_REQUERIMIENTO_COMPRA)
    }
}