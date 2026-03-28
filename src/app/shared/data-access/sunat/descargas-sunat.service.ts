import { inject, Injectable } from '@angular/core';
import { SunatReportService } from '@shared/modulos/comercial-logistica/data-access/sunat-report.service';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { SesionService } from 'core-tsi';
import { AlertErrorService } from 'ng-components-tsi';
import { Observable } from 'rxjs';
import { downloadDocument, errorImpresion } from 'shared-tsi';

@Injectable({
  providedIn: 'root'
})
export class DescargasSunatService {

  private sunatReportService = inject(SunatReportService)
  private readonly sesion = inject(SesionService)
  private readonly alertError = inject(AlertErrorService)

  private get id_cia() {
    return this.sesion.getIdCia()
  }

  downloadXMLZipPorDocumento(tipdoc: number, numint: number, title: string) {
    const xmlMap: Record<number, () => Observable<Blob>> = {
      [TIPO_DOCUMENTO.FACTURA]: () => this.sunatReportService.downloadXMLGeneralZip(this.id_cia, numint),
      [TIPO_DOCUMENTO.BOLETA]: () => this.sunatReportService.downloadXMLGeneralZip(this.id_cia, numint),
      7: () => this.sunatReportService.downloadXMLGeneralZip(this.id_cia, numint),
      8: () => this.sunatReportService.downloadXMLGeneralZip(this.id_cia, numint),
      [TIPO_DOCUMENTO.RETENCION]: () => this.sunatReportService.downloadXMLRetencionZip(numint),
      102: () => this.sunatReportService.downloadXMLGeneralZip(this.id_cia, numint),
      41: () => this.sunatReportService.downloadXMLPercepcionZip(numint),
      799: () => this.sunatReportService.downloadXMLResumenDiarioZip(numint),
      801: () => this.sunatReportService.downloadXMLComunicacionBajaZip(numint)
    }
    const service$ = xmlMap[tipdoc]?.()
    service$.subscribe({
      next: (res) => downloadDocument(res, `${title}.zip`),
      error: (err) => { errorImpresion(err.error, result => this.alertError.mostrarModalError(result)) }
    })
  }

  downloadCDRZipPorDocumento(tipdoc: number, numint: number, title: string) {
    const cdrMap: Record<number, () => Observable<Blob>> = {
      1: () => this.sunatReportService.downloadCDRGeneralZip(this.id_cia, numint),
      3: () => this.sunatReportService.downloadCDRGeneralZip(this.id_cia, numint),
      7: () => this.sunatReportService.downloadCDRGeneralZip(this.id_cia, numint),
      8: () => this.sunatReportService.downloadCDRGeneralZip(this.id_cia, numint),
      [TIPO_DOCUMENTO.RETENCION]: () => this.sunatReportService.downloadCDRRetencionZip(numint),
      102: () => this.sunatReportService.downloadCDRGeneralZip(this.id_cia, numint),
      41: () => this.sunatReportService.downloadCDRPercepcionZip(numint),
      799: () => this.sunatReportService.downloadCDRResumenDiarioZip(numint),
      801: () => this.sunatReportService.downloadCDRComunicacionBajaZip(numint)
    }
    const servicio$ = cdrMap[tipdoc]?.()
    servicio$.subscribe({
      next: (res) => downloadDocument(res, `${title}.zip`),
      error: (err) => { errorImpresion(err.error, result => this.alertError.mostrarModalError(result)) }
    })
  }

}
