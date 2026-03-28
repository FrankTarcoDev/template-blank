import { inject, Injectable } from '@angular/core';
import { CajaChicaManagerService } from './caja-chica-manager.service';
import { AlertConfirmationService, AlertErrorService, handleErrorsApi } from 'ng-components-tsi';
import { to } from 'shared-tsi';
import { firstValueFrom } from 'rxjs';
import { ImpresionesContabilidadService } from '@contabilidad/shared/data-access/impresiones-contabilidad.service';
import { mapToAprobacionCajaChica } from '../helper/mapToAprobacionCajaChica';
import { ESTADOS_CAJA, SITUACIONES } from '@shared/utils/general/constantes-contabilidad';
import { HELP_IS_RENDICION } from '../helper/help-is-rendicion';
import { CajaChicaService } from './caja-chica.service';
import { DetalleCajaChica } from '../models/caja-chica-request';

@Injectable({
  providedIn: 'root'
})
export class CajaChicaActionsService {
  private impresiones = inject(ImpresionesContabilidadService)
  private manager = inject(CajaChicaManagerService)
  private service = inject(CajaChicaService)

  private alertConfirm = inject(AlertConfirmationService)
  private alertError = inject(AlertErrorService)

  async canAccount(tipo: number, docume: number) {
    const [error, result] = await to(firstValueFrom(this.service.findByTipoAndDocume(tipo, docume)))
    if (error) return { ok: false, message: 'Error al obtener la información de la Caja / Rendición' }
    const canAccount = this.canContabilizar(result.detalle)
    if (!canAccount) return { ok: false, message: 'No se puede contabilizar porque no todos los items están contabilizados' }
    const isRendicion = HELP_IS_RENDICION(tipo)
    if (isRendicion && !result.cabecera.ftermi) return { ok: false, message: 'No se puede contabilizar porque la rendición no tiene fecha de término' }
    return { ok: true, result }
  }

  private canContabilizar(data: DetalleCajaChica[]): boolean {
    const noAnulados = data.filter(item => item.situac != SITUACIONES.ANULADO)
    if (noAnulados.length === 0) return false
    return noAnulados.every(item => item.situac == SITUACIONES.CONTABILIZADO)
  }

  async markInRendicion(tipo: number, docume: number): Promise<boolean> {
    const html = `¿Estas seguro de pasar a <b>En rendición</b> la caja chica <br> <b>N°${tipo}-${docume}</b>?`
    const confirm = await this.alertConfirm.mostrarModalConfirmacion({ texto: html })
    if (!confirm) return false;
    const sender = mapToAprobacionCajaChica(tipo, docume, ESTADOS_CAJA.EN_RENDICION, confirm)
    const [error, _result] = await to(firstValueFrom(this.manager.aprobarDesaprobar(sender)))
    if (error) {
      handleErrorsApi(error, this.alertError)
      return false;
    }
    return true
  }

  async anularDescontabilizar(tipo: number, docume: number, usecase: number): Promise<boolean> {

    const mapActions = {
      1: {
        metodo: 'descontabilizar',
        api: () => this.manager.descontabilizar(tipo, docume)
      },
      2: {
        metodo: 'anular',
        api: () => this.manager.anular(tipo, docume)
      }
    }
    const documento = HELP_IS_RENDICION(tipo) ? 'rendición' : 'caja'
    const action = mapActions[usecase];
    if (!action) return false;
    const { metodo, api } = action;
    const html = `¿Estas seguro de ${metodo} la<br>${documento} N° <b>${tipo}-${docume}</b>?`
    const confirm = await this.alertConfirm.mostrarModalConfirmacion({ texto: html, showTextarea: false })
    if (!confirm) return false;

    const [error, _result] = await to(firstValueFrom(api()))

    if (error) {
      handleErrorsApi(error, this.alertError)
      return false;
    }
    return true
  }

  impresionesAsiento(libro: string, periodo: number, mes: number, asiento: number, tipo: number, docume: number, usecase: number) {
    const mapImpresiones = {
      1: () => this.impresiones.printAsientoContabilizadoPDF(libro, periodo, mes, asiento),
      2: () => this.impresiones.printCajaRendicionPDF(tipo, docume)
    }
    mapImpresiones[usecase]()
  }
}
