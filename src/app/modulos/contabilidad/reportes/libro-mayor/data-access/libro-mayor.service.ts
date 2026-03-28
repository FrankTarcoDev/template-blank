import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';
import { SesionService } from 'core-tsi';
import { API_MESSAGE } from './api-message';
import { HttpParams } from '@angular/common/http';
import { allMesesObj } from 'shared-tsi';

const baseUrl = `${urlReport}/reportes/contabilidad/librodiario/mayor`

@Injectable({
  providedIn: 'root'
})
export class LibroMayorService {

  private apiReport = inject(ApiReportService)
  private sesion = inject(SesionService)

  private get ruc () {
    return this.sesion.getRuc()
  }

  private get razonc () {
    return this.sesion.getValue('empresa', '')
  }

  printLibroMayor(periodo:number, mes: number, moneda:string, usecase: TIPO_REPORT ) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_LIBRO_MAYOR_EXCEL : API_MESSAGE.PRINT_LIBRO_MAYOR_PDF
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('nombreMES', allMesesObj[mes] ?? '')
    .set('moneda', moneda ?? '')
    return this.apiReport.get(`${baseUrl}/${modo}`, params, descri)
  }
}
