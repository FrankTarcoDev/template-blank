import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CotizacionFiltro } from '../models/cotizacion-filtro.model';
import { urlReport } from '../../../../shared/utils/general/url';
import { ApiReportService } from '../../../../shared/data-access/api-report.service';
import { ApiService } from '@shared/data-access/api.service';
import { FormDataModel } from '@comercial/shared/models/form-data.model';
import { MAX_LENGTH_REGISTROS_EXCEL } from '@shared/utils/general/constantes';

const baseUrl = `${urlReport}/cotizacion`

@Injectable({
    providedIn: 'root'
})

export class CotizacionReportService {

    private apiReport = inject(ApiReportService)
    private api = inject(ApiService)

    printEstandarPDF(numint: number, cia: string): Observable<Blob> {
        const params = new HttpParams()
            .set('cia', cia)
        return this.apiReport.get(`${baseUrl}/${numint}/report/public/format-default.pdf`, params)
    }

    printDescuentosPDF(numint: number, cia: string): Observable<Blob> {
        const params = new HttpParams()
            .set('cia', cia)
        return this.apiReport.get(`${baseUrl}/${numint}/report/public/format-condesc-default.pdf`, params)
    }

    printTicketPDF(numint: number, cia: string): Observable<Blob> {
        const params = new HttpParams()
            .set('cia', cia)
        return this.apiReport.get(`${baseUrl}/${numint}/report/public/format-ticket-1.pdf`, params)
    }

    printMargenUtilidadPDF(numint: number): Observable<Blob> {
        return this.apiReport.get(`${baseUrl}/${numint}/report/formato-con-margen`,)
    }

    downloadCotizacionesExcel(sender: CotizacionFiltro): Observable<Blob> {
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codsuc', sender.codsuc)
            .set('lugemi', sender.lugemi)
            .set('codven', sender.codven)
            .set('codcli', sender.codcli)
            .set('limit', MAX_LENGTH_REGISTROS_EXCEL)
            .set('offset', 0)
        return this.apiReport.get(`${urlReport}/consultas/cotizacion/excel.xlsx`, params)
    }

    downloadFormatoBlancoDetalleExcel(): Observable<Blob> {
        return this.apiReport.get(`${urlReport}/exportacionFormato/download-formato-items-cotizacion`)
    }

    importDetalle(sender: FormDataModel) {
        let formData: FormData = new FormData()
        formData.append('file', sender.file)
        formData.append('nombrearchivo', sender.nombrearchivo)
        return this.api.post(`${urlReport}/importaExcel/items-cotizacion`, formData)
    }
}
