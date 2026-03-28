import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GuiaInternaServiciosDespachoResponse } from '../models/guia-interna-servicios-despacho-response.model';
import { urlReport } from '../../../../shared/utils/general/url';
import { ApiReportService } from '../../../../shared/data-access/api-report.service';
import { GuiaInternaServiciosDespachoFiltro } from '../models/guia-interna-servicios-despacho-filtro.model';
import { API_MESSAGE } from './api-message';

const urlReportesGuiaInterna = `${urlReport}/guia-interna`
const urlReportesGuiaDespacho = `${urlReport}/guiaDespacho`
const urlReportesGuiaInternaServicios = `${urlReport}/guia-interna-por-servicios`

@Injectable({
    providedIn: 'root'
})

export class GuiaInternaServiciosDespachoReportService {

    private apiReport = inject(ApiReportService)

    printGuiaInternaEstandarPDF(formato: number, numint: number, cia: string): Observable<Blob> {
        const params = new HttpParams().set('cia', cia)
        return this.apiReport.get(`${urlReportesGuiaInterna}/${numint}/report/public/format-${formato}.pdf`, params, API_MESSAGE.PRINT_GUIA_INTERNA)
    }

    printGuiaInternaServiciosEstandarPDF(numint: number, cia: string): Observable<Blob> {
        const params = new HttpParams().set('cia', cia)
        return this.apiReport.get(`${urlReportesGuiaInternaServicios}/${numint}/report/public/format-default.pdf`, params, API_MESSAGE.PRINT_GUIA_INTERNA_SERVICIOS)
    }

    printGuiaInternaDespachoEstandarPDF(numint: number, cia: string): Observable<Blob> {
        const params = new HttpParams().set('cia', cia)
        return this.apiReport.get(`${urlReportesGuiaDespacho}/${numint}/report/public/format-default.pdf`, params, API_MESSAGE.PRINT_GUIA_DESPACHO)
    }

    printEtiquetasPDF(data: GuiaInternaServiciosDespachoResponse[]): Observable<Blob> {
        return this.apiReport.post(`${urlReportesGuiaInterna}/detalle-etiquetas/pdf`, data, null, API_MESSAGE.PRINT_ETIQUETAS_GUIA_INTERNA)
    }

    downloadGuiaInternaServiciosExcel(sender: GuiaInternaServiciosDespachoFiltro): Observable<Blob> {
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codsuc', sender.codsuc)
            .set('id', sender.id)
            .set('codmot', sender.codmot)
            .set('codven', sender.codven)
            .set('lugemi', sender.lugemi)
            .set('codcli', sender.codcli)
            .set('limit', -1)
            .set('offset', 0)
        return this.apiReport.get(`${urlReport}/consultas/guia-interna-por-servicios/excel.xlsx`, params, API_MESSAGE.DOWNLOAD_GUIA_INTERNA_SERVICIOS)
    }

    downloadGuiaInternaDespachoExcel(sender: GuiaInternaServiciosDespachoFiltro): Observable<Blob> {
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codsuc', sender.codsuc)
            .set('id', sender.id)
            .set('codmot', sender.codmot)
            .set('codven', sender.codven)
            .set('lugemi', sender.lugemi)
            .set('codcli', sender.codcli)
            .set('limit', -1)
            .set('offset', 0)
        return this.apiReport.get(`${urlReport}/consultas/guia-interna/excel.xlsx`, params, API_MESSAGE.DOWNLOAD_GUIA_DESPACHO)
    }
}