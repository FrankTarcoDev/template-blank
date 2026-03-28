import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlReport } from '../../../utils/general/url';
import { ApiReportService } from '../../../data-access/api-report.service';

@Injectable({
  providedIn: 'root'
})

export class ComprobantesReportService {

  private apiReport = inject(ApiReportService)

  printFormatAgrupadoGeneralPDF(
    tipdoc: number,
    id_cia: number,
    numint: number,
    agrupado: boolean
  ): Observable<Blob> {
    const docTypes: Record<number, string> = {
      1: "/factura",
      3: "/boleta",
      7: "/nota-credito",
      8: "/nota-debito"
    }
    const tipo = docTypes[tipdoc]
    if (!tipo) return null
    const fullUrl = `${urlReport}${tipo}/${id_cia}/${numint}/pdf/format-default.pdf`
    const params = new HttpParams().set('agrupado', agrupado)
    return this.apiReport.get(fullUrl, params)
  }

  printFormatAgrupadoFacturaPDF(formato: number, numint: number, cia: string, agrupado: boolean): Observable<Blob> {
    const formatPaths: { [key: number]: string } = {
      1: 'format-1.pdf',
      2: 'format-ticket.pdf',
      3: 'format-default.pdf'
    }
    const formatFile = formatPaths[formato]
    if (!formatFile) return null
    const fullUrl = `${urlReport}/factura/${numint}/report/public/${formatFile}`
    const params = new HttpParams()
      .set('cia', cia)
      .set('agrupado', agrupado)
    return this.apiReport.get(fullUrl, params)
  }

  printFormatAgrupadoBoletaPDF(formato: number, numint: number, cia: string, agrupado: boolean): Observable<Blob> {
    const formatPaths: { [key: number]: string } = {
      1: 'format-1.pdf',
      2: 'format-ticket.pdf',
      3: 'format-default.pdf'
    }
    const formatFile = formatPaths[formato]
    if (!formatFile) return null
    const fullUrl = `${urlReport}/boleta/${numint}/report/public/${formatFile}`
    const params = new HttpParams()
      .set('cia', cia)
      .set('agrupado', agrupado)

    return this.apiReport.get(fullUrl, params)
  }

  printFormatAgrupadoGuiaRemisionPDF(numint: number, cia: string, agrupado: boolean): Observable<Blob> {
    const fullUrl = `${urlReport}/guia-remision/${numint}/report/public/default.pdf`
    const params = new HttpParams()
      .set('cia', cia)
      .set('agrupado', agrupado)
    return this.apiReport.get(fullUrl, params)
  }

  printFacturaMasterPDF(numint: number): Observable<Blob> {
    const params = new HttpParams()
      .set('agrupado', true)
    return this.apiReport.get(`${urlReport}/factura/${numint}/report-master/format-default.pdf`, params)
  }
}