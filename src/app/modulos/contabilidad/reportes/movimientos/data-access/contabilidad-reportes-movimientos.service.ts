import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlErp, urlReport } from '@shared/utils/general/url';
import { SesionService } from 'core-tsi';
import { allMesesObj } from 'shared-tsi';
import { API_MESSAGE } from './api-message';
import { ReportMovimientosRequest } from '../models/report-movimientos.request';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';

const baseUrl = `${urlReport}/reportes/contabilidad/Movimientos`

@Injectable({
  providedIn: 'root'
})
export class ContabilidadReportesMovimientosService {

  private apiReport = inject(ApiReportService)
  private sesion = inject(SesionService)

  private razonc = this.sesion.getValue('empresa','')
  private ruc = this.sesion.getRuc()
  
  printMovimientosCentroCosto(periodo: number, mes: number, ccosto: string, desccosto:string) {
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('ccostos', ccosto ?? '')
    .set('desCcostos', desccosto ?? '')
    .set('razonc', this.razonc)
    .set('ruc', this.ruc)
    .set('nombreMes', allMesesObj[mes] ?? '')
    return this.apiReport.get(`${baseUrl}/centroCosto/pdf`, params, API_MESSAGE.PRINT_MOVIMIENTOS_CENTRO_COSTO)
  }

  printMovimientosCuenta(sender:ReportMovimientosRequest, usecase:TIPO_REPORT) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_MOVIMIENTOS_CUENTA : API_MESSAGE.PRINT_MOVIMIENTOS_CUENTA
    const sendReport = {...sender, razonc: this.razonc, ruc: this.ruc}
    return this.apiReport.post(`${baseUrl}/cuentas/${modo}`, sendReport, null, descri)
  }

  downloadMovimientosResumen(sender:ReportMovimientosRequest){
    const sendReport = {...sender, razonc: this.razonc, ruc: this.ruc}
    return this.apiReport.post(`${baseUrl}/cuentas/excel/resumido`, sendReport, null, API_MESSAGE.DOWNLOAD_MOVIMIENTOS_CUENTA_RESUMIDO)
  }

  downloadMovimientosCuentaProyecto(sender:ReportMovimientosRequest){
    const sendReport = {...sender, razonc: this.razonc, ruc: this.ruc}
    return this.apiReport.post(`${baseUrl}/cuentas-proyecto/excel`, sendReport, null, API_MESSAGE.DOWNLOAD_MOVIMIENTOS_CUENTA_PROYECTO)
  }

  downloadMovimientosAcumulados(sender:ReportMovimientosRequest){
    const sendReport = {...sender, razonc: this.razonc, ruc: this.ruc}
    return this.apiReport.post(`${urlReport}/reportes/contabilidad/movimientos/acumulados/excel`, sendReport, null, API_MESSAGE.DOWNLOAD_MOVIMIENTOS_CUENTA_ACUMULADO)
  }
  
}
