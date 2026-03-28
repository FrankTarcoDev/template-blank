import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';
import { SesionService } from 'core-tsi';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlReport}/reportes/contabilidad/Acumuladoanual`

@Injectable({
  providedIn: 'root'
})
export class ContabilidadReportesAcumuladoAnualReportService {

  private apiReport = inject(ApiReportService)
  private sesion = inject(SesionService)
  
  private get ruc () {
    return this.sesion.getRuc()
  }

  private get razonc () {
    return this.sesion.getValue('empresa', '')
  }

  printAcumuladoAnualSaldoCuenta(periodo:number, nivel:number, moneda:string, desmon:string, usecase: TIPO_REPORT) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_ACUMULADO_ANUAL_SALDO_CUENTAS : API_MESSAGE.PRINT_ACUMULADO_ANUAL_SALDO_CUENTAS

    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('nivel', nivel ?? '')
    .set('moneda', moneda ?? '')
    .set('desMoneda', desmon ?? '')
    .set('cuenta1', -1)
    .set('cuenta2', -1)
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    return this.apiReport.get(`${baseUrl}/saldoscuenta/${modo}`, params, descri)

  }

}
