import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { HttpParams } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})

export class KanbanReportService {

    private apiReport = inject(ApiReportService)

    printDetalleKanbanPDF(codkan: string, codkanDesc: string, tipinv: number, tipinvDesc: string, codalm: number, codalmDesc: string): Observable<Blob> {
        const params = new HttpParams()
            .set('codkan', codkan ?? '')
            .set('codkanDesc', codkanDesc ?? '')
            .set('tipinv', tipinv ?? '')
            .set('tipinvDesc', tipinvDesc ?? '')
            .set('codalm', codalm ?? '')
            .set('codalmDesc', codalmDesc ?? '')
        return this.apiReport.get(`${urlReport}/kanban/pdf/detalles`, params)
    }

    printPedidoKanbanPDF(codkan: string, codkanDesc: string, tipinv: number, tipinvDesc: string, codalm: number, codalmDesc: string): Observable<Blob> {
        const params = new HttpParams()
            .set('codkan', codkan ?? '')
            .set('codkanDesc', codkanDesc ?? '')
            .set('tipinv', tipinv ?? '')
            .set('tipinvDesc', tipinvDesc ?? '')
            .set('codalm', codalm ?? '')
            .set('codalmDesc', codalmDesc ?? '')
        return this.apiReport.get(`${urlReport}/kanban/pdf/pedidos`, params)
    }

    downloadFormatoDetalleExcel(codkan: string, tipinv: number, codalm: number, soloFormato?: boolean): Observable<Blob> {
        const params = new HttpParams()
            .set('codkan', codkan ?? '')
            .set('tipinv', tipinv ?? '')
            .set('codalm', codalm ?? '')
            .set('soloFormato', soloFormato ?? false)
        return this.apiReport.get(`${urlReport}/kanban/detalle/exporta-excel`, params)
    }
}
