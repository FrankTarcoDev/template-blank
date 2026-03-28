import { inject, Injectable } from '@angular/core';
import { DescargasContabilidadService } from '@contabilidad/shared/data-access/descargas-contabilidad.service';
import { ImpresionesContabilidadService } from '@contabilidad/shared/data-access/impresiones-contabilidad.service';
import { AlertConfirmationService, AlertErrorService, handleErrorsApi } from 'ng-components-tsi';
import { MantenerAsientoManagerService } from './mantener-asiento-manager.service';
import { CONTABILIDAD_ACTIONS } from '@contabilidad/shared/utils/action-type';

@Injectable({
  providedIn: 'root'
})
export class MantenerAsientoActionsService {

  private descargas = inject(DescargasContabilidadService);
  private impresion = inject(ImpresionesContabilidadService)
  private manager = inject(MantenerAsientoManagerService)
  private alertError = inject(AlertErrorService)
  private alertconfirmation = inject(AlertConfirmationService)

  descargasAsiento(libro: string, periodo: number, mes: number, asiento: number, tipo: number) {
    const mapDescargas = {
      1: () => this.descargas.downloadFormatoAsientoExcel(libro, periodo, mes, asiento),
      2: () => this.descargas.downloadFormatoAsientoDesglozadoExcel(libro, periodo, mes, asiento)
    }
    mapDescargas[tipo]()
  }

  impresionesAsiento(libro: string, periodo: number, mes: number, asiento: number, tipo: number) {
    const mapImpresiones = {
      1: () => this.impresion.printAsientoContabilizadoPDF(libro, periodo, mes, asiento),
      2: () => this.impresion.printAsientoProcesoPDF(libro, periodo, mes, asiento)
    }
    mapImpresiones[tipo]()
  }

  private mapContabilidad = {
    [CONTABILIDAD_ACTIONS.DESCONTABILIZAR]: (libro:string, periodo:number, mes: number, asiento:number) => this.manager.descontabilizar(libro, periodo, mes, asiento),
    [CONTABILIDAD_ACTIONS.ANULAR]: (libro:string, periodo:number, mes: number, asiento:number) => this.manager.anular(libro, periodo, mes, asiento)
  }


  async anularDescontabilizar(libro: string, periodo: number, mes: number, asiento: number, tipo: CONTABILIDAD_ACTIONS, fn: () => void) {
    const action = this.mapContabilidad[tipo](libro, periodo, mes, asiento);
    if (!action) return;
    const html = `¿Estas seguro de ${CONTABILIDAD_ACTIONS[tipo]} el asiento <br> <b>${asiento}</b>?`
    const result = await this.alertconfirmation.mostrarModalConfirmacion({ texto: html, showTextarea: false })
    if(!result) return;
    action.subscribe({
      next: () => fn?.(),
      error: (err) => handleErrorsApi(err, this.alertError)
    })
  }

}
