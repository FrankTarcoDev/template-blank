import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ResumenVentasFiltro } from '../models/registro-ventas-filtro.model';
import { urlReport } from '@shared/utils/general/url';
import { ApiReportService } from '@shared/data-access/api-report.service';

const urlReportesComercial = `${urlReport}/reportes/comercial`

@Injectable({
    providedIn: 'root'
})
export class ResumenVentasReportService {

    private apiReport = inject(ApiReportService)

    printResumenVentasPDF(sender: ResumenVentasFiltro): Observable<Blob> {
        const params = new HttpParams()
            .set('periodo', sender.periodo ?? '')
            .set('mes', sender.mes ?? '')
            .set('codsuc', sender.codsuc ?? '')
            .set('sucursalDescri', sender.sucursalDescri ?? '')
        return this.apiReport.get(`${urlReportesComercial}/resumen-ventas-compras`, params)
    }
}