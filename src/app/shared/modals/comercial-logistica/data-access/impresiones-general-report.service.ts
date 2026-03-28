import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { urlReport } from '@shared/utils/general/url';
import { Observable } from 'rxjs';
import { ApiReportService } from '../../../data-access/api-report.service';

@Injectable({
    providedIn: 'root'
})

export class ImpresionesGeneralReportService {

    private apiReport = inject(ApiReportService)

    printOrdenProduccionEstandarPDF(formato: number, numint: number, cia: string): Observable<Blob> {
        const params = new HttpParams().set('cia', cia)
        const fileName = formato == 1 ? 'format-default.pdf' : `format-${formato}.pdf`
        return this.apiReport.get(`${urlReport}/orden-produccion/${numint}/report/public/${fileName}`, params)
    }

    printOrdenProduccionMaterialesPDF(numint: number): Observable<Blob> {
        const params = new HttpParams().set('numint', numint)
        return this.apiReport.get(`${urlReport}/orden-produccion/pdf/formato-con-materiales`, params)
    }

    printGuiaRecepcionEstandarPDF(numint: number): Observable<Blob> {
        return this.apiReport.get(`${urlReport}/guiaRecepcion/${numint}/report/format-1.pdf`, null)
    }

    printGuiaInternaProduccionEstandarPDF(numint: number, cia: string): Observable<Blob> {
        const params = new HttpParams().set('cia', cia)
        return this.apiReport.get(`${urlReport}/guia-interna-produccion/${numint}/report/public/format-default.pdf`, params)
    }

    printDocumentoImportacionEstandarPDF(formato: number, numint: number, cia: string): Observable<Blob> {
        const params = new HttpParams().set('cia', cia)
        return this.apiReport.get(`${urlReport}/documento-importacion/${numint}/report/public/format-${formato}.pdf`, params)
    }

    printOrdenCompraImportacionEstandarPDF(numint: number, cia: string): Observable<Blob> {
        const params = new HttpParams().set('cia', cia)
        return this.apiReport.get(`${urlReport}/importacion-orden-compra/${numint}/report/public/format-default.pdf`, params)
    }

    printContratoEstandarPDF(numint: number): Observable<Blob> {
        return this.apiReport.get(`${urlReport}/contrato/${numint}/v2/default`)
    }

    printReqRendicionEstandarPDF(numint: number): Observable<Blob> {
        return this.apiReport.get(`${urlReport}/requerimiento-rendicion/${numint}/v2/default`)
    }
}