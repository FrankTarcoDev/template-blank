import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';
import { SesionService } from 'core-tsi';
import { allMesesObj } from 'shared-tsi';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlReport}/reportes/contabilidad/cajaybanco`

@Injectable({
  providedIn: 'root'
})
export class ContabilidadReportesCajaBancoReportService {

  private apiReport = inject(ApiReportService)
  private sesion = inject(SesionService)

  private get ruc () {
    return this.sesion.getRuc()
  }

  private get razonc () {
    return this.sesion.getValue('empresa', '')
  }

  printMovimientoEfectivo(periodo:number, mes:number, moneda:string, checkDetalleAsiento:boolean, usecase:TIPO_REPORT) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_CAJA_BANCO_MOVIMIENTOS : API_MESSAGE.PRINT_CAJA_BANCO_MOVIMIENTOS
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('nombreMes', allMesesObj[mes] ?? '')
    .set('moneda', moneda ?? '')
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('check', checkDetalleAsiento ? 'S' : 'N' )
    .set('check2', checkDetalleAsiento ? 2 : 1)
    return this.apiReport.get(`${baseUrl}/detalleEfectivo/${modo}`, params, descri)
  }

  printCuentaCorriente(periodo:number, mes:number, moneda:string, checkDetalleAsiento:boolean, usecase:TIPO_REPORT) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_CAJA_BANCO_CUENTA_CORRIENTE : API_MESSAGE.PRINT_CAJA_BANCO_CUENTA_CORRIENTE
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('nombreMes', allMesesObj[mes] ?? '')
    .set('moneda', moneda ?? '')
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('check', checkDetalleAsiento ? 'S' : 'N' )
    .set('check2', checkDetalleAsiento ? 2 : 1)
    return this.apiReport.get(`${baseUrl}/cuentaCorriente/${modo}`, params, descri)
  }

  printPorFecha(cuenta:string, fecha:string) {
    const param = new HttpParams()
    .set('cuenta', cuenta ?? '')
    .set('fecha', fecha ?? '')
    .set('swinicial', 'N')
    return this.apiReport.get(`${urlReport}/reportes/contabilidad/caja-bancos-fecha/pdf`, param, API_MESSAGE.PRINT_CAJA_BANCO_FECHA)
  }
}
