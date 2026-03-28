import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlReport } from '@shared/utils/general/url';
import { ConsultaKardexArticuloFiltro } from '../models/consulta-kardex-articulo-filtro';
import { ConsultaEtiquetasFiltro } from '../models/consulta-etiquetas-filtro';

@Injectable({
  providedIn: 'root'
})
export class ModalsComercialLogisticaReportService {

  private apiReport = inject(ApiReportService)

  downloadArticulosWithStockByAlmacenExcel(tipo: number, tipinv: number, codtit: number, almacenes: string, incstock: boolean, anystock: string,
    codart?: string, descri?: string, femisi?: string, tipcamcab?: number, codmon?: string, incigvcab?: boolean, codprov?: string) {
    const params = new HttpParams()
      .set('formato', 'excel')
      .set('tipo', tipo ?? '')
      .set('tipinv', tipinv ?? '')
      .set('codtit', codtit ?? '')
      .set('codart', codart ?? '')
      .set('descri', descri ?? '')
      .set('codprov', codprov ?? '')
      .set('almacenes', almacenes ?? '')
      .set('incstock', incstock ?? '')
      .set('codmon', codmon ?? '')
      .set('femisi', femisi ?? '')
      .set('tipcamcab', tipcamcab ?? '')
      .set('incigvcab', incigvcab ?? '')
      .set('anystock', anystock ?? '')

    return this.apiReport.get(`${urlReport}/articulo-reportes/stock`, params)
  }

  downloadKardexByArticuloExcel(sender: ConsultaKardexArticuloFiltro) {
    let params = new HttpParams()
    const mes = sender.mes == -1 ? '' : sender.mes == 0 ? '00' : sender.mes
    const checkTodos = sender.mes == -1 ? true : false
    params = new HttpParams()
      .set('tipinv', sender.tipinv ?? '')
      .set('codart', sender.codart ?? '')
      .set('periodo', sender.periodo ?? '')
      .set('mes', mes)
      .set('codalm', sender.codalm ?? '')
      .set('checkTodos', checkTodos)
      .set('etiqueta', sender.etiqueta ?? '')
      .set('lote', sender.lote ?? '')
      .set('formato', 'excel')

    return this.apiReport.get(`${urlReport}/articulo-reportes/kardex`, params)
  }

  printEtiquetaPDF(etiqueta: number) {
    return this.apiReport.get(`${urlReport}/etiqueta/${etiqueta}/pdf`)
  }

  printEtiquetasMasivoPDF(sender: { etiquetas: string[] }) {
    return this.apiReport.post(`${urlReport}/etiqueta/generar`, sender)
  }

  downloadEtiquetasGeneralExcel(sender: ConsultaEtiquetasFiltro) {
    const params = new HttpParams()
      .set('tipStock', sender.tipStock ?? '')
      .set('codprov', sender.codprov ?? '')
      .set('tipinv', sender.tipinv ?? '')
      .set('etiqueta', sender.etiqueta ?? '')
      .set('codart', sender.codart ?? '')
      .set('calidad', '')
      .set('color', '')
      .set('codalm', sender.codalm ?? '')
      .set('ubica', sender.ubica ?? '')
      .set('lote', sender.lote ?? '')
      .set('ancho', sender.ancho ?? '')
      .set('largo', sender.largo ?? '')
      .set('fdesde', sender.fdesde ?? '')
      .set('fhasta', sender.fhasta ?? '')
      .set('nrocarrete', sender.nrocarrete ?? '')
    return this.apiReport.get(`${urlReport}/etiqueta/exportar-etiquetas`, params)
  }

  downloadMovimientoByEtiquetaExcel(etiqueta: string, periodo?: number, codalm?: number) {
    let params = new HttpParams()
    if (periodo) params = params.set('periodo', periodo)
    if (codalm) params = params.set('codalm', codalm)
    return this.apiReport.get(`${urlReport}/etiqueta/movimientos/excel/${etiqueta}`, params)
  }
}