import { inject, Injectable } from '@angular/core';
import { SunatService } from '@shared/modulos/comercial-logistica/data-access/sunat.service';
import { AlertErrorService, handleErrorsApi } from 'ng-components-tsi';

@Injectable({
  providedIn: 'root'
})
export class SunatActionsService {

  private sunatService = inject(SunatService)
  private readonly alertError = inject(AlertErrorService)


  enviarSunat(tipdoc: number, numint: number, fn: (message: string) => void) {
    this.sunatService.sendSunat(tipdoc, numint).subscribe({
      next: (res) => {
        if (res != null && res.responseCode == "0") {
          fn(res.responseDescription)
        } else {
          handleErrorsApi(res.responseDescription + ' ' + res.responseCode, this.alertError)
        }
      }, error: (err) => { handleErrorsApi(err.error.message, this.alertError) }
    })
  }

  actualizarCDR(tipdoc: number, numint: number, fn: (message: string) => void) {
    this.sunatService.updateCdr(tipdoc, numint).subscribe({
      next: (res) => {
        if (res != null && res.responseCode == "0") {
          fn(res.responseDescription)
        } else if (res != null && res.responseCode == "0004") {
          fn(res.responseDescription + ' ' + res.responseCode)
        } else {
          handleErrorsApi(res.responseDescription + ' ' + res.responseCode, this.alertError)
        }
      }, error: (err) => { handleErrorsApi(err.error.message, this.alertError) }
    })
  }

  
}
