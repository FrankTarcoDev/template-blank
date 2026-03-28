import { inject, Injectable } from '@angular/core';
import { ConciliacionBancariaReportService } from '@contabilidad/conciliacion-bancaria/data-access/conciliacion-bancaria-report.service';
import { ImportaBankOperations } from '@contabilidad/conciliacion-bancaria/models/importa-banks-operations';
import { ProvisionObligacionesReportService } from '@contabilidad/provision-obligaciones/data-access/provision-obligaciones-report.service';
import { RegistroComprasReportService } from '@contabilidad/registro-compras/data-access/registro-compras-report.service';
import { firstValueFrom } from 'rxjs';
import { printPDF, printPDFOfBase64, printPDFv2, to } from 'shared-tsi';

@Injectable({
  providedIn: 'root'
})
export class ImportacionesContabilidadService {

  private registroComprasReport = inject(RegistroComprasReportService)
  private conciliacionBancariaReport = inject(ConciliacionBancariaReportService)
  private provisionObligacionesReport = inject(ProvisionObligacionesReportService)

  async importTxtSire(file: File) {
    const [error, result] = await to(firstValueFrom(this.registroComprasReport.importTxtSire(file)));
    if (error) return { ok: false, error };
    printPDFv2(result);
    return { ok: true };
  }

  async importTxtHonorarios(file: File) {
    const [error, result] = await to(firstValueFrom(this.registroComprasReport.importTxtHonorarios(file)));
    if (error) return { ok: false, error };
    printPDFv2(result);
    return { ok: true };
  }

  async importTxtValidaSire(file: File) {
    const [error, result] = await to(firstValueFrom(this.registroComprasReport.importTxtValidaSire(file)));
    if (error) return { ok: false, error };
    printPDFv2(result);
    return { ok: true };
  }

  async importBankOperations(data: ImportaBankOperations) {
    const [error, result] = await to(firstValueFrom(this.conciliacionBancariaReport.importBankOperations(data)));
    if (error) return { ok: false, error };
    if(result.pdf) {
      printPDFOfBase64(result.pdf);
      return { ok: false}
    }
    return { ok: true };
  }

  async importProvisionObligaciones(file:File, moneda:string, tipcam:number) {
    const [error, result] = await to(firstValueFrom(this.provisionObligacionesReport.importProvision(file, moneda, tipcam)));
    if (error) return { ok: false, error };
    if(result.pdf) {
      printPDFOfBase64(result.pdf);
      return { ok: false}
    }
    return { ok: true, list: result.list };
  }
}
