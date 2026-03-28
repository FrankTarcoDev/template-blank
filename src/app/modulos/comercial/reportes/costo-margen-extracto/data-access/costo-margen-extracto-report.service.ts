import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CostoMargenExtractoFiltro } from '../models/costo-margen-extracto-filtro.model';
import { urlReport } from '@shared/utils/general/url';
import { ApiReportService } from '@shared/data-access/api-report.service';

const urlReportesComercial = `${urlReport}/reportes/comercial`

@Injectable({
  providedIn: 'root'
})
export class CostoMargenExtractoReportService {

  private apiReport = inject(ApiReportService)

  printCostoVentasPDF(sender: CostoMargenExtractoFiltro): Observable<Blob> {
    const params = new HttpParams()
      .set('tipinv', sender.tipinv ?? '')
      .set('tipdoc', sender.tipdoc ?? '')
      .set('fdesde', sender.fdesde ?? '')
      .set('fhasta', sender.fhasta ?? '')
      .set('tipo', sender.tipo ?? '')
      .set('codmon', sender.codmon ?? '')
      .set('incclase', sender.incclase ?? '')
      .set('clase01', sender.clase01 ?? '')
      .set('codigo', sender.codigo ?? '')
      .set('clase02', sender.clase02 ?? '')
      .set('codigo02', sender.codigo02 ?? '');
 
    return this.apiReport.get(`${urlReportesComercial}/inventario/costo-ventas/pdf`, params)
  }

  downloadCostoVentasExcel(sender: CostoMargenExtractoFiltro): Observable<Blob> {
    const params = new HttpParams()
      .set('tipinv', sender.tipinv ?? '')
      .set('tipdoc', sender.tipdoc ?? '')
      .set('fdesde', sender.fdesde ?? '')
      .set('fhasta', sender.fhasta ?? '')
      .set('tipo', sender.tipo ?? '')
      .set('codmon', sender.codmon ?? '')
      .set('incclase', sender.incclase ?? '')
      .set('clase01', sender.clase01 ?? '')
      .set('codigo', sender.codigo ?? '')
      .set('clase02', sender.clase02 ?? '')
      .set('codigo02', sender.codigo02 ?? '');

    return this.apiReport.get(`${urlReportesComercial}/inventario/costo-ventas/excel`, params)
  }

  printMargenUtilidadPDF(sender: CostoMargenExtractoFiltro): Observable<Blob> {
    const params = new HttpParams()
      .set('tipinv', sender.tipinv ?? '')
      .set('tipmon', sender.codmon ?? '')
      .set('fdesde', sender.fdesde ?? '')
      .set('fhasta', sender.fhasta ?? '')
      .set('incclase', sender.incclase ?? '')
      .set('clase01', sender.clase01 ?? '')
      .set('clase02', sender.clase02 ?? '')
      .set('codigo01', sender.codigo ?? '')
      .set('codigo02', sender.codigo02 ?? '')
      .set('resumen', String(sender.resumen ?? ''))
      .set('tipo', sender.tipdoc ?? '')

    return this.apiReport.get(`${urlReportesComercial}/margen-utilidad/pdf`, params)
  }

  downloadMargenUtilidadExcel(sender: CostoMargenExtractoFiltro): Observable<Blob> {
    const params = new HttpParams()
      .set('tipinv', sender.tipinv ?? '')
      .set('tipmon', sender.codmon ?? '')
      .set('fdesde', sender.fdesde ?? '')
      .set('fhasta', sender.fhasta ?? '')
      .set('incclase', sender.incclase ?? '')
      .set('clase01', sender.clase01 ?? '')
      .set('desclase01', sender.desclase01 ?? '')
      .set('clase02', sender.clase02 ?? '')
      .set('desclase02', sender.desclase02 ?? '')
      .set('codigo01', sender.codigo ?? '')
      .set('codigo02', sender.codigo02 ?? '')
      .set('resumen', String(sender.resumen ?? ''))
      .set('tipo', sender.tipdoc ?? '')

    return this.apiReport.get(`${urlReportesComercial}/margen-utilidad/excel`, params)
  }

  printExtractoVentasPDF(sender: CostoMargenExtractoFiltro): Observable<Blob> {
    const params = new HttpParams()
      .set('tipinv', sender.tipinv ?? '')
      .set('tipmon', sender.codmon ?? '')
      .set('fdesde', sender.fdesde ?? '')
      .set('fhasta', sender.fhasta ?? '')
      .set('incclase', sender.incclase ?? '')
      .set('clase01', sender.clase01 ?? '')
      .set('clase02', sender.clase02 ?? '')
      .set('codigo01', sender.codigo ?? '')
      .set('codigo02', sender.codigo02 ?? '')
      .set('resumen', String(sender.resumen ?? ''))
      .set('tipo', sender.tipdoc ?? '')
      .set('destin', sender.destin ?? '')
      .set('codcli', '')
      .set('codsuc', sender.codsuc ?? '')

    return this.apiReport.get(`${urlReportesComercial}/estracto-de-ventas/pdf`, params)
  }

  downloadExtractoVentasExcel(sender: CostoMargenExtractoFiltro): Observable<Blob> {
    const params = new HttpParams()
      .set('tipinv', sender.tipinv ?? '')
      .set('tipmon', sender.codmon ?? '')
      .set('fdesde', sender.fdesde ?? '')
      .set('fhasta', sender.fhasta ?? '')
      .set('incclase', sender.incclase ?? '')
      .set('clase01', sender.clase01 ?? '')
      .set('clase02', sender.clase02 ?? '')
      .set('codigo01', sender.codigo ?? '')
      .set('codigo02', sender.codigo02 ?? '')
      .set('resumen', String(sender.resumen ?? ''))
      .set('tipo', sender.tipdoc ?? '')
      .set('destin', sender.destin ?? '')
      .set('codcli', '')
      .set('codsuc', sender.codsuc ?? '')

    return this.apiReport.get(`${urlReportesComercial}/estracto-de-ventas/excel`, params) 
  }
}