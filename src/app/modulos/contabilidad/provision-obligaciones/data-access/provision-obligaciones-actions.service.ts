import { inject, Injectable } from '@angular/core';
import { ProvisionObligacionesService } from './provision-obligaciones.service';
import { firstValueFrom } from 'rxjs';
import { formatDateToDDMMYYYY, to, validaArray } from 'shared-tsi';
import { AlertConfirmationService, AlertErrorService, AlertService, handleErrorsApi } from 'ng-components-tsi';
import { ModalsContabilidadService } from '@contabilidad/modals/data-access/modals-contabilidad.service';
import { ProvisionObligacionesManagerService } from './provision-obligaciones-manager.service';
import { ImpresionesContabilidadService } from '@contabilidad/shared/data-access/impresiones-contabilidad.service';

@Injectable({
  providedIn: 'root'
})
export class ProvisionObligacionesActionsService {
  private readonly modalsContabilidad = inject(ModalsContabilidadService)
  private readonly manager = inject(ProvisionObligacionesManagerService)
  private readonly service = inject(ProvisionObligacionesService)
  private readonly impresiones = inject(ImpresionesContabilidadService)
  private readonly alertError = inject(AlertErrorService)
  private readonly alertService = inject(AlertService)
  private readonly alertConfirm = inject(AlertConfirmationService)

  approveDetails(libro: string, periodo: number, mes: number, asiento: number, motivo:string, fecha:string, hora:string) {
    const safeMotivo = motivo ?? 'No se consigno motivo.'
    const classMotivo = motivo ? '' : 'text-error fw-bold'
    const message = `<span class="fs-9"><b>Planilla N° ${libro}-${periodo}-${mes?.toString().padStart(2, '0')}-${asiento}</b></span><br>
    <div class="fs-8">
    <b>Aprobada por: </b><br>
    <b>Fecha: </b> ${formatDateToDDMMYYYY(fecha)} a las ${hora ?? ''} <hr>
    <b>Motivo: </b><br>
    <span class="${classMotivo}">${safeMotivo}</span>
    </div>`
    this.alertService.showSuccessAlert(message)
  }

  print(libro: string, periodo: number, mes: number, asiento: number) {
    this.impresiones.printPlanillaProvisionObligacionesPDF(libro, periodo, mes, asiento)
  }

  async approbe(libro: string, periodo: number, mes: number, asiento: number): Promise<boolean> {
    const [error, result] = await to(firstValueFrom(this.service.findByPlanilla(libro, periodo, mes, asiento)))
    if (error) {
      handleErrorsApi(error, this.alertError)
      return false
    }
    if (!validaArray(result.documentos)) {
      this.alertError.mostrarModalError('No hay documentos para aprobar.')
      return false
    }
    const modal = await this.modalsContabilidad.aprobarProvisionObligaciones(result)
    if (!modal) return false
    return true
  }

  async anular(libro: string, periodo: number, mes: number, asiento: number, razonc: string, femisi: string): Promise<boolean> {
    const planilla = `${libro}-${periodo}-${mes?.toString().padStart(2, '0')}-${asiento}`
    const html = `Se anulará la planilla de provisión de obligaciones: <br><b>N° ${planilla}</b>
      Cliente: ${razonc ?? 'ND'}
      Fecha: ${formatDateToDDMMYYYY(femisi)}`
    const motivo = await this.alertConfirm.mostrarModalConfirmacion({ texto: html })
    if (!motivo) return false
    const [error, _result] = await to(firstValueFrom(this.manager.anular(libro, periodo, mes, asiento, motivo)))
    if (error) {
      handleErrorsApi(error, this.alertError)
      return false
    }
    return true
  }
}
