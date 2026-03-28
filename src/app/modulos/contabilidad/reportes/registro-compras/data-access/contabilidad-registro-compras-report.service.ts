import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { TIPO_REPORT } from '@shared/utils/reportes/tipo-report';
import { API_MESSAGE } from './api-message';
import { HttpParams } from '@angular/common/http';
import { SesionService } from 'core-tsi';
import { allMesesObj } from 'shared-tsi';
import { LibrosContables } from '@contabilidad/mantener-asiento/utils/constantes';

const baseUrl = `${urlReport}/reportes/contabilidad/compras`

@Injectable({
  providedIn: 'root'
})
export class ContabilidadRegistroComprasReportService {

  private apiReport = inject(ApiReportService)
  private sesion = inject(SesionService)
  
  private get razonc () {
    return this.sesion.getValue('empresa', '')
  }

  private get ruc () {
    return this.sesion.getRuc()
  }

  private get user () {
    return this.sesion.getCodUser()
  }

  printRegistroComprasConsistencia(periodo:number, mes: number, asientoDesde:number, asientoHasta:number, usecase: TIPO_REPORT ) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_REGISTRO_COMPRAS_CONSISTENCIA_EXCEL : API_MESSAGE.PRINT_REGISTRO_COMPRAS_CONSISTENCIA_PDF
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('libro', LibrosContables.REGISTRO_COMPRAS)
    .set('nombreMES', allMesesObj[mes] ?? '')
    .set('asiento1', asientoDesde ?? '')
    .set('asiento2', asientoHasta ?? '')
    .set('user', this.user ?? '')
    return this.apiReport.get(`${baseUrl}/consistencia/${modo}`, params, descri)
  }

  printRegistroComprasDocumento(periodo:number, mes: number, usecase: TIPO_REPORT ) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_REGISTRO_COMPRAS_DOCUMENTO_EXCEL : API_MESSAGE.PRINT_REGISTRO_COMPRAS_DOCUMENTO_PDF
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('libro', LibrosContables.REGISTRO_COMPRAS)
    .set('nombreMES', allMesesObj[mes] ?? '')
    return this.apiReport.get(`${baseUrl}/documento/${modo}`, params, descri)
  }

  printRegistroComprasProveedor(periodo:number, mesDesde: number, mesHasta:number, codprov:string) {
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('periodo', periodo ?? '')
    .set('mes1', mesDesde ?? '')
    .set('mes2', mesHasta ?? '')
    .set('codigo', codprov ?? '')
    .set('libro', LibrosContables.REGISTRO_COMPRAS)
    .set('nombreMes1', allMesesObj[mesDesde] ?? '')
    .set('nombreMes2', allMesesObj[mesHasta] ?? '')
    return this.apiReport.get(`${baseUrl}/proveedor/pdf`, params, API_MESSAGE.PRINT_REGISTRO_COMPRAS_PROVEEDOR_PDF)
  }

  downloadRegistroComprasProveedor(periodo:number, mesDesde: number, mesHasta:number, codprov:string) {
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('periodo', periodo ?? '')
    .set('mes1', mesDesde ?? '')
    .set('mes2', mesHasta ?? '')
    .set('codigo', codprov ?? '')
    .set('libro', LibrosContables.REGISTRO_COMPRAS)
    return this.apiReport.getNoBlob<any>(`${baseUrl}/proveedor/excel`, params, API_MESSAGE.DOWNLOAD_REGISTRO_COMPRAS_PROVEEDOR_EXCEL)
  }

  printRegistroComprasAsiento(periodo:number, mes: number, usecase: TIPO_REPORT ) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_REGISTRO_COMPRAS_ASIENTO_EXCEL : API_MESSAGE.PRINT_REGISTRO_COMPRAS_ASIENTO_PDF
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('libro', LibrosContables.REGISTRO_COMPRAS)
    .set('nombreMes', allMesesObj[mes] ?? '')
    return this.apiReport.get(`${baseUrl}/registroAsiento/${modo}`, params, descri)
  }


  printRegistroComprasDetracciones(periodo:number, mes: number, usecase: TIPO_REPORT ) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_REGISTRO_COMPRAS_DETRACCIONES_EXCEL : API_MESSAGE.PRINT_REGISTRO_COMPRAS_DETRACCIONES_PDF
    const params = new HttpParams()
    .set('razonc', this.razonc ?? '')
    .set('ruc', this.ruc ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('libro', LibrosContables.REGISTRO_COMPRAS)
    .set('nombreMES', allMesesObj[mes] ?? '')
    .set('user', this.user ?? '')
    return this.apiReport.get(`${baseUrl}/detracciones/${modo}`, params, descri)
  }

  printRegistroComprasGuiaInternaRelacionadas(tipo:number, fdesde:string, fhasta:string, codprov:string, resumen:boolean, usecase: TIPO_REPORT ) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_REGISTRO_COMPRAS_GUIA_INTERNA_EXCEL : API_MESSAGE.PRINT_REGISTRO_COMPRAS_GUIA_INTERNA_PDF
    const params = new HttpParams()
    .set('tipo', tipo ?? 3)
    .set('fdesde', fdesde ?? '')
    .set('fhasta', fhasta ?? '')
    .set('codprov', codprov ?? '')
    .set('resumen', resumen ?? true)
    .set('tipoReporte', modo)
    return this.apiReport.get(`${baseUrl}`, params, descri)
  }

  printRegistroComprasProyecto(periodo:number, mesDesde: number, mesHasta:number, proyec:string, desproyec:string, usecase: TIPO_REPORT) {
    const modo = usecase == TIPO_REPORT.EXCEL ? 'excel' : 'pdf'
    const descri = usecase == TIPO_REPORT.EXCEL ? API_MESSAGE.DOWNLOAD_REGISTRO_COMPRAS_PROYECTO_EXCEL : API_MESSAGE.PRINT_REGISTRO_COMPRAS_PROYECTO_PDF
    const params = new HttpParams()
    .set('proyec', proyec ?? '')
    .set('desproyec', desproyec ?? '')
    .set('periodo', periodo ?? '')
    .set('mdesde', mesDesde ?? '')
    .set('mhasta', mesHasta ?? '')
    return this.apiReport.get(`${baseUrl}/proyecto/${modo}`, params, descri)
  }

  printRegistroComprasSireRelacionadas(tipo:number, fdesde:string, fhasta:string, codprov:string ) {
    const params = new HttpParams()
    .set('tipo', tipo ?? 0)
    .set('fdesde', fdesde ?? '')
    .set('fhasta', fhasta ?? '')
    .set('codprov', codprov ?? '')
    return this.apiReport.get(`${baseUrl}/sire/pdf`, params, API_MESSAGE.PRINT_REGISTRO_COMPRAS_SIRE_PDF)
  }
}