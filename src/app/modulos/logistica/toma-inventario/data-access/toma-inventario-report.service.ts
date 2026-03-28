import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlExport, urlReport } from '../../../../shared/utils/general/url';
import { ApiReportService } from '../../../../shared/data-access/api-report.service';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlReport}/toma-inventario`

@Injectable({
    providedIn: 'root'
})

export class TomaInventarioReportService {

    private apiReport = inject(ApiReportService)

    printEstandarPDF(formato: number, numint: number, cia: string): Observable<Blob> {
        const params = new HttpParams().set('cia', cia)
        const fullUrl = `${baseUrl}/${numint}/report/public/format-${formato}.pdf`
        return this.apiReport.get(fullUrl, params, API_MESSAGE.PRINT_TOMA_INVENTARIO)
    }

    printDiferenciasPDF(numint: number, tipo: number, incetiqueta: string, incclase: string, clase01: number, clase02: number): Observable<Blob> {
        const params = new HttpParams()
            .set('tipo', tipo)
            .set('incetiqueta', incetiqueta)
            .set('incclase', incclase)
            .set('clase01', clase01)
            .set('clase02', clase02)
        return this.apiReport.get(`${baseUrl}/${numint}/diferencial`, params, API_MESSAGE.PRINT_DIFERENCIA_TOMA_INVENTARIO)
    }

    downloadInventarioAperturaExcel(numint: number): Observable<Blob> {
        const params = new HttpParams().set('numint', numint)
        return this.apiReport.get(`${urlReport}/exportacionFormato/download-toma-inventario/v2`, params, API_MESSAGE.DOWNLOAD_TOMA_INVENTARIO_APERTURA)
    }

    downloadInventarioMensualExcel(numint: number): Observable<Blob> {
        return this.apiReport.get(`${baseUrl}/${numint}/exporta-excel-detalle-mensual`, null, API_MESSAGE.DOWNLOAD_TOMA_INVENTARIO_MENSUAL)
    }

    exportFormatoDetalleExcel(numint?: number): Observable<Blob> {
        let params = new HttpParams()
        if (numint) params = params.set('numint', numint.toString())
        return this.apiReport.get(`${urlExport}/exportacionFormato/download-toma-inventario/v2`, params, API_MESSAGE.EXPORT_FORMAT_DETAILS)
    }
}