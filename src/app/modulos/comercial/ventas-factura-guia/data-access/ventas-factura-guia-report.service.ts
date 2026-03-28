import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, of, switchMap, throwError } from 'rxjs';
import { VentasFacturaGuiaFiltro } from '../models/ventas-factura-guia-filtro.model';
import { urlReport } from '../../../../shared/utils/general/url';
import { ApiReportService } from '../../../../shared/data-access/api-report.service';
import { VentasFacturaGuiaService } from './ventas-factura-guia.service';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { getValueOfList, printPDF, printPDFv2 } from 'shared-tsi';
import { tipodocMap } from '../utils/constantes';
import { AlertErrorService, Recursos } from 'ng-components-tsi';
import { ClienteComercialStoreService } from '@comercial/shared/ui/cabecera-documento-comercial/store/cliente-comercial-store.service';
import { MAX_LENGTH_REGISTROS_EXCEL, TIPO_DOCUMENTO } from '@shared/utils/general/constantes';

@Injectable({
  providedIn: 'root'
})

export class VentasFacturaGuiaReportService {

  private apiReport = inject(ApiReportService)
  private ventasFacturaGuiaService = inject(VentasFacturaGuiaService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly clienteStore = inject(ClienteComercialStoreService)

  downloadVentasFacturaGuiaExcel(sender: VentasFacturaGuiaFiltro): Observable<Blob> {
    const params = new HttpParams()
      .set('situac', sender.situac)
      .set('fdesde', sender.fdesde)
      .set('fhasta', sender.fhasta)
      .set('codsuc', sender.codsuc)
      .set('lugemi', sender.lugemi)
      .set('codven', sender.codven)
      .set('destin', sender.destino)
      .set('tipdoc', sender.tipdoc)
      .set('codmot', sender.codmot)
      .set('estadosunat', sender.estadoSunat)
      .set('codcli', sender.codcli)
      .set('limit', MAX_LENGTH_REGISTROS_EXCEL)
      .set('offset', 0)
    return this.apiReport.get(`${urlReport}/consultas/comprobante-venta/excel.xlsx`, params)
  }

  printVistaPreviaPDF(dataSender: DocumentosCab, tipdoc: number, recursos:Recursos) {
    return this.ventasFacturaGuiaService.calcular(dataSender, tipdoc).pipe(
      switchMap(res => {
        if (![TIPO_DOCUMENTO.NOTA_CREDITO, TIPO_DOCUMENTO.NOTA_DEBITO].includes(Number(tipdoc)) && res.status != 1) {
          return throwError(() => new Error(res.message));
        }
        let data = [TIPO_DOCUMENTO.NOTA_CREDITO, TIPO_DOCUMENTO.NOTA_DEBITO].includes(Number(tipdoc)) ? res : res.object;
        const descodcpag = getValueOfList(this.clienteStore.condicionesPago(),data.codcpag,'codpag')?.despag || ''
        const desmot     = getValueOfList(recursos.motivos || [],data.codmot,'codmot')?.desmot || ''
        const desven     = getValueOfList(recursos.vendedores || [],data.codven,'codven')?.descven || ''
        data = { ...data, descodcpag, desmot, desven }
        return this.apiReport.post(`${urlReport}/documentoCab/preview`, data).pipe(
          switchMap(pdfRes => {
            return of({ pdfRes, data });
          })
        )
      })
    )
  }
  downloadVentasFacturaGuiaPDF(formato:number, numint:number,cia:string,tipdoc:number) {
    const formatMap: { [key: number]: string } = {
      1: 'format-a4.pdf',
      2: 'format-ticket.pdf',
      3: 'format-default.pdf'
    };

    const docType = tipodocMap[tipdoc] || 'factura';
    const formatoArchivo = formatMap[formato] || 'format-default.pdf';
    const params = new HttpParams()
      .set('cia', cia)
    return this.apiReport.get(`${urlReport}/${docType}/${numint}/report/public/${formatoArchivo}`, params);
  }
  downloadVentasFacturaGuiaPDFv2(tipdoc: number, id_cia: number, numint: number) {
    
    return this.apiReport.get(`${urlReport}/${tipodocMap[tipdoc] || 'factura'}/${id_cia}/${numint}/pdf/format-default.pdf`)
    
  }
}