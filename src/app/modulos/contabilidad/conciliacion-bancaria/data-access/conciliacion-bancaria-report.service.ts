import { inject, Injectable } from '@angular/core';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { urlExport, urlReport } from '@shared/utils/general/url';
import { IConsultaConciliacion } from '../models/IConsultaConciliacion';
import { HttpParams } from '@angular/common/http';
import { FormDataModel } from '@comercial/shared/models/form-data.model';
import { ImportaBankOperations } from '../models/importa-banks-operations';
import { API_MESSAGE } from './api-message';
import { SesionService } from 'core-tsi';

const baseUrl = `${urlReport}/reportes/contabilidad/conciliacion-bancaria`
const baseExport = `${urlExport}`
const baseImport = `${urlReport}/importaExcel`

@Injectable({
  providedIn: 'root'
})
export class ConciliacionBancariaReportService {

  private apiReport = inject(ApiReportService)
  private sesion = inject(SesionService)

  private get ruc () {
    return this.sesion.getRuc()
  }

  private get razonc () {
    return this.sesion.getValue('empresa', '')
  }

  printBankOperationsNoConciliadas(search:IConsultaConciliacion) {
    const {cuenta, periodo, mes, codcli} = search
    const params = new HttpParams()
    .set('cuenta', cuenta ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('codcli', codcli ?? '');
    return this.apiReport.get(`${baseUrl}/operacionesnoregistradas/pdf`, params, API_MESSAGE.PRINT_BANK_OPERATIONS_NO_CONCILIADAS)
  }

  printConciliacionBancaria(search:IConsultaConciliacion) {
    const {cuenta, periodo, mes, codcli} = search
    const params = new HttpParams()
    .set('cuenta', cuenta ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('codcli', codcli ?? '');
    return this.apiReport.get(`${baseUrl}/conciliacion/pdf`, params, API_MESSAGE.PRINT_CONCILIACION_BANCARIA)
  }

  exportConciliacionBancaria(search:IConsultaConciliacion) {
    const {cuenta, periodo, mes, codcli} = search
    const params = new HttpParams()
    .set('cuenta', cuenta ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('codcli', codcli ?? '');
    return this.apiReport.get(`${baseUrl}/conciliacion/excel.xlsx`, params, API_MESSAGE.EXPORT_CONCILIACION_BANCARIA)
  }

  exportMovementsUnregistered({cuenta,periodo,mes}:IConsultaConciliacion) {
    const params = new HttpParams()
    .set('cuenta', cuenta ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '');
    return this.apiReport.get(`${baseUrl}/movimiento-no-registrados/excel`, params, API_MESSAGE.EXPORT_MOVEMENTS_UNREGISTERED)
  }

  exportFormatBankOperations() {
    return this.apiReport.get(`${baseExport}/exportacionFormato/operaciones-bancarias`, null, API_MESSAGE.EXPORT_FORMAT_BANK_OPERATIONS)
  }

  exportFormatBankOperationsNoConciliadas(cuenta:string, periodo:number, mes:number) {
    const params = new HttpParams()
    .set('cuenta', cuenta ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '');
    return this.apiReport.get(`${baseExport}/reportes/contabilidad/conciliacion-bancaria/no-conciliadas/excel.xlsx`, params, API_MESSAGE.EXPORT_FORMAT_BANK_OPERATIONS_NO_CONCILIADAS)
  }

  importBankOperations(data:ImportaBankOperations){
    const {cuenta,periodo,mes,tipo, file, nombrearchivo} = data
    const params = new HttpParams()
    .set('cuenta', cuenta ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('tipo', tipo ?? '');

    const formData: FormData = new FormData()
    formData.append('file', file)
    formData.append('ruc', this.ruc)
    formData.append('razonc', this.razonc)
    formData.append('nombrearchivo', nombrearchivo)
    return this.apiReport.postNoBlob<{pdf:any, list:any[], message:string}>(`${baseImport}/operaciones-bancarias`, formData, params, API_MESSAGE.IMPORT_BANK_OPERATIONS)

  }
}
