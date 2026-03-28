import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { RegistroVentasFiltro } from '../models/registro-ventas-filtro.model';
import { urlReport } from '@shared/utils/general/url';
import { ApiReportService } from '@shared/data-access/api-report.service';


const urlReportesComercial = `${urlReport}/reportes/comercial`

@Injectable({
  providedIn: 'root'
})
export class RegistroVentasReportService {

  private apiReport = inject(ApiReportService)

  printRegistroVentasDetalladoPDF(sender: RegistroVentasFiltro): Observable<Blob> {
    const params = new HttpParams()
      .set('razonc', sender.razonc)
      .set('ruc', sender.ruc)
      .set('tipdoc', sender.tipdoc)
      .set('codsuc', sender.codsuc)
      .set('lugemi', sender.lugemi)
      .set('codmot', sender.codmot)
      .set('sucursalDescri', sender.sucursalDescri)
      .set('lugemiDescri', sender.lugemiDescri)
      .set('tipdocDescri', sender.tipdocDescri)
      .set('motivoDescri', sender.motivoDescri)
      .set('codcli', sender.codcli)
      .set('codven', sender.codven)
      .set('codvenDesc', sender.codvenDesc)
      .set('fdesde', sender.fdesde)
      .set('fhasta', sender.fhasta)
      .set('moneda', sender.moneda)

    return this.apiReport.get(`${urlReportesComercial}/factura/registroVentas/pdf`, params)
  }

  printRegistroVentasResumidoPDF(sender: RegistroVentasFiltro): Observable<Blob> {
    const params = new HttpParams()
      .set('razonc', sender.razonc)
      .set('ruc', sender.ruc)
      .set('tipdoc', sender.tipdoc)
      .set('codsuc', sender.codsuc)
      .set('lugemi', sender.lugemi)
      .set('codmot', sender.codmot)
      .set('sucursalDescri', sender.sucursalDescri)
      .set('lugemiDescri', sender.lugemiDescri)
      .set('tipdocDescri', sender.tipdocDescri)
      .set('motivoDescri', sender.motivoDescri)
      .set('codcli', sender.codcli)
      .set('codven', sender.codven)
      .set('codvenDesc', sender.codvenDesc)
      .set('fdesde', sender.fdesde)
      .set('fhasta', sender.fhasta)
      .set('moneda', sender.moneda)

    return this.apiReport.get(`${urlReportesComercial}/factura/registroVentasResumido/pdf`, params)
  }

  downloadRegistroVentasEstandarExcel(sender: RegistroVentasFiltro): Observable<Blob> {
    const params = new HttpParams()
      .set('razonc', sender.razonc)
      .set('nombreMes', sender.nombreMes)
      .set('ruc', sender.ruc)
      .set('periodo', sender.periodo)
      .set('tipdoc', sender.tipdoc)
      .set('codsuc', sender.codsuc)
      .set('lugemi', sender.lugemi)
      .set('codmot', sender.codmot)
      .set('fdesde', sender.fdesde)
      .set('fhasta', sender.fhasta)
      .set('codven', sender.codven)
      .set('codcli', sender.codcli)

    return this.apiReport.get(`${urlReportesComercial}/factura/registroVentas/excel`, params)
  }

  downloadRegistroVentasExtendidoExcel(sender: RegistroVentasFiltro): Observable<Blob> {
    const params = new HttpParams()
      .set('razonc', sender.razonc)
      .set('nombreMes', sender.nombreMes)
      .set('ruc', sender.ruc)
      .set('periodo', sender.periodo)
      .set('tipdoc', sender.tipdoc)
      .set('codsuc', sender.codsuc)
      .set('lugemi', sender.lugemi)
      .set('codmot', sender.codmot)
      .set('fdesde', sender.fdesde)
      .set('fhasta', sender.fhasta)
      .set('codven', sender.codven)
      .set('codcli', sender.codcli)
      
    return this.apiReport.get(`${urlReportesComercial}/factura/registroVentas/extendido/excel`, params)
  }
  downloadRegistroVentasProyectoExcel(sender: RegistroVentasFiltro): Observable<Blob> {
    const params = new HttpParams()
      .set('razonc', sender.razonc)
      .set('nombreMes', sender.nombreMes)
      .set('ruc', sender.ruc)
      .set('periodo', sender.periodo)
      .set('tipdoc', sender.tipdoc)
      .set('codsuc', sender.codsuc)
      .set('lugemi', sender.lugemi)
      .set('codmot', sender.codmot)
      .set('fdesde', sender.fdesde)
      .set('fhasta', sender.fhasta)
      .set('codven', sender.codven)
      .set('codcli', sender.codcli)
      
    return this.apiReport.get(`${urlReportesComercial}/factura/registroVentas/proyecto/excel`, params)
  }
}