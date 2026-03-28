import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';
import { API_MESSAGE } from './api-message';
import { SesionService } from 'core-tsi';
import { HttpParams } from '@angular/common/http';
import { LibrosContables } from '@contabilidad/mantener-asiento/utils/constantes';
import { allMesesObj } from 'shared-tsi';

const baseUrl = `${urlReport}/reportes/contabilidad/honorarios`

@Injectable({
  providedIn: 'root'
})
export class ContabilidadHonorariosReportService {

  private apiReport = inject(ApiReportService)
  private sesion = inject(SesionService)

  private get ruc () {
    return this.sesion.getRuc()
  }

  private get razonc () {
    return this.sesion.getValue('empresa', '')
  }

  printRegistroHonorarios(periodo:number, mes: number, usecase: TIPO_REPORT ) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel.xlsx' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_HONORARIOS_REGISTRO_EXCEL : API_MESSAGE.PRINT_HONORARIOS_REGISTRO_PDF
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('libro', LibrosContables.HONORARIOS_PROFESIONALES)
    .set('nombreMes', allMesesObj[mes] ?? '')
    return this.apiReport.get(`${baseUrl}/honorario/${modo}`, params, descri)
  }


  downloadHonorariosPlamePs4(periodo:number, mes:number){
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    return this.apiReport.get(`${baseUrl}/honorario/plamePs4`, params, API_MESSAGE.DOWNLOAD_HONORARIOS_PLAME_PS4)
  }

  downloadHonorariosPlame4ta(periodo:number, mes:number){
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    return this.apiReport.get(`${baseUrl}/honorario/plame4Ta`, params, API_MESSAGE.DOWNLOAD_HONORARIOS_PLAME_4TA)
  }


  printHonorariosProveedor(periodo:number, mesDesde: number, mesHasta:number, codprov:string) {
      const params = new HttpParams()
      .set('razonc', this.razonc ?? '')
      .set('ruc', this.ruc ?? '')
      .set('periodo', periodo ?? '')
      .set('mes1', mesDesde ?? '')
      .set('mes2', mesHasta ?? '')
      .set('codigo', codprov ?? '')
      .set('libro', LibrosContables.HONORARIOS_PROFESIONALES)
      .set('nombreMes1', allMesesObj[mesDesde] ?? '')
      .set('nombreMes2', allMesesObj[mesHasta] ?? '')
      return this.apiReport.get(`${baseUrl}/proveedor/pdf`, params, API_MESSAGE.PRINT_HONORARIOS_PROVEEDOR_PDF)
    }
}
