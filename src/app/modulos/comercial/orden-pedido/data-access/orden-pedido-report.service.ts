import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OrdenPedidoFiltro } from '../models/orden-pedido-filtro.model';
import { urlReport } from '../../../../shared/utils/general/url';
import { FormDataModel } from '../../shared/models/form-data.model';
import { ApiReportService } from '../../../../shared/data-access/api-report.service';
import { MAX_LENGTH_REGISTROS_EXCEL } from '@shared/utils/general/constantes';

const baseUrl = `${urlReport}/ordenPedido`

@Injectable({
    providedIn: 'root'
})

export class OrdenPedidoReportService {

    private apiReport = inject(ApiReportService)

    printEstandarPDF(formato: number, numint: number, cia: string): Observable<Blob> {
        let endpoint = (formato == 1 || formato == 3) ? 'format-default.pdf' : 'format-default-codadd.pdf'
        const params = new HttpParams().set('cia', cia)
        return this.apiReport.get(`${baseUrl}/${numint}/report/public/${endpoint}`, params)
    }

    printSaldosPDF(numint: number): Observable<Blob> {
        return this.apiReport.get(`${urlReport}/reporte-saldos/${numint}/default`)
    }

    printMaterialesPDF(numint: number): Observable<Blob> {
        const params = new HttpParams().set('numint', numint)
        return this.apiReport.get(`${baseUrl}/pdf/formato-con-materiales`, params)
    }

    printMargenUtilidadPDF(numint: number): Observable<Blob> {
        return this.apiReport.get(`${baseUrl}/${numint}/report/formato-con-margen`)
    }

    downloadOrdenPedidoExcel(sender: OrdenPedidoFiltro, isPaginado: boolean): Observable<Blob> {
        const limit = isPaginado ? (sender.limit ? sender.limit : 100) : MAX_LENGTH_REGISTROS_EXCEL
        const offset = isPaginado ? (sender.offset ? sender.offset : 0) : 0
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codsuc', sender.codsuc)
            .set('codven', sender.codven)
            .set('codmot', sender.lugemi)
            .set('codcli', sender.codcli)
            .set('limit', limit)
            .set('offset', offset)
        return this.apiReport.get(`${urlReport}/consultas/orden-pedido/excel.xlsx`, params)
    }

    importOrdenPedidoCENEstandar(sender: FormDataModel): Observable<Blob> {
        let formData: FormData = new FormData()
        formData.append('file', sender.file)
        formData.append('ruc', sender.ruc)
        formData.append('razonc', sender.razonc)
        formData.append('nombrearchivo', sender.nombrearchivo)
        return this.apiReport.post(`${urlReport}/importaExcel/genera-orden-pedido`, formData)
    }

    downloadFormatoBlancoEstandarExcel(): Observable<Blob> {
        return this.apiReport.get(`${urlReport}/exportacionFormato/genera-orden-pedido/excel`)
    }

    importOrdenPedidoCENExtendido(sender: FormDataModel): Observable<Blob> {
        let formData: FormData = new FormData()
        formData.append('file', sender.file)
        formData.append('ruc', sender.ruc)
        formData.append('razonc', sender.razonc)
        formData.append('nombrearchivo', sender.nombrearchivo)
        return this.apiReport.post(`${urlReport}/importaExcel/genera-orden-pedido-extendido`, formData)
    }

    downloadFormatoBlancoExtendidoExcel(): Observable<Blob> {
        return this.apiReport.get(`${urlReport}/exportacionFormato/genera-orden-pedido-extendido/excel`)
    }
}
