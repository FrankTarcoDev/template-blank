import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { HttpParams } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})

export class ArticuloExoneradoIscReportService {

    private apiReport = inject(ApiReportService)

    downloadArticuloIscExcel(descri: string): Observable<Blob> {
        const params = new HttpParams()
            .set('descri', descri ? '%' + descri + '%' : '%%')
        return this.apiReport.get(`${urlReport}/articulo-isc/1/exporta-larticulosisc`, params)
    }
}
