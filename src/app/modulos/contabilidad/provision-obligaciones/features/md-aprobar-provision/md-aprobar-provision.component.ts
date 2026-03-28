import { Component, computed, inject, signal } from '@angular/core';
import { AlertConfirmationService, AlertErrorService, handleErrorsApi, MdGenericoComponent, TableUltimateComponent, ToastService } from "ng-components-tsi";
import { UiHeaderAprobacionComponent } from "@shared/modals/ui/ui-header-aprobacion/ui-header-aprobacion.component";
import { DecimalPipe } from '@angular/common';
import { ProvisionObligacionesRequest } from '@contabilidad/provision-obligaciones/models/provision-obligaciones.request';
import { datatableAprobarProvisionObligaciones } from '@contabilidad/provision-obligaciones/utils/datatable';
import { sumarValores } from 'shared-tsi';
import { PlanillaCxpManagerService } from '@cuentas-pagar/planilla/planilla-shared/data-access/planilla-cxp-manager.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { keyCxp } from '@cuentas-pagar/planilla/planilla-shared/utils/constantes';
import { STATUS_MODAL } from '@shared/utils/constantes-modal';

@Component({
  selector: 'app-md-aprobar-provision',
  imports: [MdGenericoComponent, UiHeaderAprobacionComponent, DecimalPipe, TableUltimateComponent],
  templateUrl: './md-aprobar-provision.component.html',
  styles: ``
})
export class MdAprobarProvisionComponent {
  private manager = inject(PlanillaCxpManagerService)
  private readonly alertConfirm = inject(AlertConfirmationService)
  private readonly toast = inject(ToastService)
  private readonly alertError = inject(AlertErrorService)
  private readonly modal = inject(NgbActiveModal)

  title = 'Aprobación de provisión de obligaciones'
  header = datatableAprobarProvisionObligaciones
  sender = signal<ProvisionObligacionesRequest>({})
  cabecera = computed(() => this.sender()?.cabecera)
  detalle = computed(() => this.sender()?.documentos ?? [])
  comentario: string = ''

  totalProvisionado = computed(() => {
    const documentos = this.detalle()
    return sumarValores(documentos, 'importe')
  })

  async aprobar() {
    const confirm = await this.alertConfirm.mostrarModalConfirmacion({ showTextarea: false, texto: '¿Está seguro de aprobar el documento?' })
    if (!confirm) return
    const { libro, periodo, mes, secuencia } = this.cabecera()
    this.manager.aprobar({ libro, periodo, mes, secuencia, situac: 'B', observ: this.comentario }).subscribe({
      next: () => {
        this.toast.success('Éxito', 'Se aprobó correctamente.')
        this.modal.close(STATUS_MODAL.APPROBED)
      },
      error: (err) => handleErrorsApi(err, this.alertError)
    })
  }

  async anular() {
    const { libro, periodo, mes, secuencia } = this.cabecera()
    const planilla = `${libro}-${periodo}-${mes?.toString().padStart(2, '0')}-${secuencia}`
    const motivo = await this.alertConfirm.mostrarModalConfirmacion({
      texto: `Se anulará la planilla: <br><b>N° ${planilla}</b>`
    })

    if (!motivo) return
    this.manager.anular(libro, periodo, mes, secuencia, motivo, keyCxp.PLANILLA_PROVISION_OBLIGACIONES).subscribe({
      next: () => {
        this.toast.success('Exito', 'Se anuló correctamente la planilla')
        this.modal.close(STATUS_MODAL.DISAPPROBED)
      },
      error: (err) => handleErrorsApi(err, this.alertError)
    })


  }

}
