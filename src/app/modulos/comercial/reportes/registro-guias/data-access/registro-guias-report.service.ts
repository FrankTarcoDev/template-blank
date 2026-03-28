import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { RegistroGuiasFiltro } from '../models/registro-guias-filtro.model';
import { urlReport } from '@shared/utils/general/url';
import { ApiReportService } from '@shared/data-access/api-report.service';

const urlReportesComercial = `${urlReport}/reportes/comercial`

@Injectable({
    providedIn: 'root'
})
export class RegistroGuiasReportService {

    private apiReport = inject(ApiReportService)

    printRegistroGuiasDetalladoPDF(sender: RegistroGuiasFiltro): Observable<Blob> {
        const params = new HttpParams()
            .set('periodo', sender.periodo)
            .set('mes', sender.mes)
            .set('codsuc', sender.codsuc)
            .set('sucursalDescri', sender.sucursalDescri)
            .set('lugemi', sender.lugemi)
            .set('lugemiDescri', sender.lugemiDescri)
            .set('codmot', sender.codmot)
            .set('motivoDescri', sender.motivoDescri)
            .set('resumen', false)
            .set('formato', 'PDF')
            .set('situac', sender.situac == '-1' ? '' : sender.situac)

        return this.apiReport.get(`${urlReportesComercial}/registro-guias`, params)
    }

    printRegistroGuiasResumidoPDF(sender: RegistroGuiasFiltro): Observable<Blob> {
        const params = new HttpParams()
            .set('periodo', sender.periodo)
            .set('mes', sender.mes)
            .set('codsuc', sender.codsuc)
            .set('sucursalDescri', sender.sucursalDescri)
            .set('lugemi', sender.lugemi)
            .set('lugemiDescri', sender.lugemiDescri)
            .set('codmot', sender.codmot)
            .set('motivoDescri', sender.motivoDescri)
            .set('resumen', true)
            .set('formato', 'PDF')
            .set('situac', sender.situac == '-1' ? '' : sender.situac)

        return this.apiReport.get(`${urlReportesComercial}/registro-guias`, params)
    }

    downloadRegistroGuiasExcel(sender: RegistroGuiasFiltro): Observable<Blob> {
        const params = new HttpParams()
            .set('periodo', sender.periodo)
            .set('mes', sender.mes)
            .set('codsuc', sender.codsuc)
            .set('sucursalDescri', sender.sucursalDescri)
            .set('lugemi', sender.lugemi)
            .set('lugemiDescri', sender.lugemiDescri)
            .set('codmot', sender.codmot)
            .set('motivoDescri', sender.motivoDescri)
            .set('resumen', false)
            .set('formato', 'EXCEL')
            .set('situac', sender.situac == '-1' ? '' : sender.situac)

        return this.apiReport.get(`${urlReportesComercial}/registro-guias`, params)
    }
}