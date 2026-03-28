import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlErp, urlReport } from '../../../utils/general/url';
import { ApiReportService } from '../../../data-access/api-report.service';

@Injectable({
    providedIn: 'root',
})

export class SunatReportService {

    private apiReport = inject(ApiReportService)

    downloadXMLGeneralZip(cia: number, numint: number): Observable<Blob> {
        return this.apiReport.get(`${urlErp}/consultas-fe/cpe/${cia}/${numint}/sunat-xml.zip`)
    }

    downloadCDRGeneralZip(cia: number, numint: number): Observable<Blob> {
        return this.apiReport.get(`${urlErp}/consultas-fe/cpe/${cia}/${numint}/sunat-cdr.zip`)
    }

    downloadXMLPercepcionZip(numint: number): Observable<Blob> {
        return this.apiReport.get(`${urlReport}/percepcion/${numint}/sunat-xml.zip`)
    }

    downloadCDRPercepcionZip(numint: number): Observable<Blob> {
        return this.apiReport.get(`${urlReport}/percepcion/${numint}/sunat-cdr.zip`)
    }

    // RETENCION
    downloadXMLRetencionZip(numint: number): Observable<Blob> {
        return this.apiReport.get(`${urlReport}/retencion/${numint}/sunat-xml.zip`)
    }

    downloadCDRRetencionZip(numint: number): Observable<Blob> {
        return this.apiReport.get(`${urlReport}/retencion/${numint}/sunat-cdr.zip`)
    }
    

    downloadXMLResumenDiarioZip(idres: number): Observable<Blob> {
        return this.apiReport.get(`${urlErp}/fe-resumen-diario-cab/${idres}/sunat-xml.zip`)
    }

    downloadCDRResumenDiarioZip(idres: number): Observable<Blob> {
        return this.apiReport.get(`${urlErp}/fe-resumen-diario-cab/${idres}/sunat-cdr.zip`)
    }

    downloadXMLComunicacionBajaZip(idbaj: number): Observable<Blob> {
        return this.apiReport.get(`${urlErp}/fe-comunica-baja-cab/${idbaj}/sunat-xml.zip`)
    }

    downloadCDRComunicacionBajaZip(idbaj: number): Observable<Blob> {
        return this.apiReport.get(`${urlErp}/fe-comunica-baja-cab/${idbaj}/sunat-cdr.zip`)
    }

    downloaAllZip(numint: number, tipdoc: number): Observable<Blob> {
        const params = new HttpParams()
            .set('tipdoc', tipdoc)
        return this.apiReport.get(`${urlReport}/consultas-fe/comprobante/${numint}/descargarZip`, params)
    }
}
