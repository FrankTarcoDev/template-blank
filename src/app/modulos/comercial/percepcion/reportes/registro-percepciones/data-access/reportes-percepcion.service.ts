import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlReport } from '../../../../../../shared/utils/general/url';
import { RegistroPercepcionesFiltro } from '../models/registro-percepciones-filtro.model';
import { ApiReportService } from '@shared/data-access/api-report.service';

const baseUrl = `${urlReport}/percepcion`

@Injectable({
  providedIn: 'root'
})
export class ReportesPercepcionService {

  private apiReport = inject(ApiReportService)

  reportRegistroPercepcion(sender: RegistroPercepcionesFiltro): Observable<Blob> {
    const params = new HttpParams()
      .set('codcli', sender.codcli)
      .set('periodo', sender.periodo)
      .set('mes', sender.mes)
      .set('tipo', sender.tipo)
    return this.apiReport.get(`${baseUrl}/reporte/registros`, params)
  }

  reportRegistroPercepcionPorCliente(sender: RegistroPercepcionesFiltro): Observable<Blob> {
    const params = new HttpParams()
      .set('codcli', sender.codcli)
      .set('periodo', sender.periodo)
      .set('mes', sender.mes)
      .set('tipo', sender.tipo)
    return this.apiReport.get(`${baseUrl}/reporte/cliente`, params)
  }

  reportRegistroRegimenPercepcion(sender: RegistroPercepcionesFiltro): Observable<Blob> {
    const params = new HttpParams()
      .set('codcli', sender.codcli)
      .set('periodo', sender.periodo)
      .set('mes', sender.mes)
      .set('tipo', sender.tipo)
    return this.apiReport.get(`${baseUrl}/reporte/regimen`, params)
  }
}