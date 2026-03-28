import { inject, Injectable } from '@angular/core';
import { CuentaPagarResponse } from '../models/cuenta-pagar-response.model';
import { AlertConfirmationService, AlertService, configModal, handleModal, ToastService } from 'ng-components-tsi';
import { PlanillaCxpService } from './planilla-cxp.service';
import { keyCxp } from '../utils/constantes';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { firstValueFrom } from 'rxjs';
import { DocumentosAdjuntosActionService } from '../../../../../shared/data-access/documentos-adjuntos-action.service';
import { ImpresionesContabilidadService } from '../../../../contabilidad/shared/data-access/impresiones-contabilidad.service';
import { EnviarCorreoActionService } from '../../../../../shared/data-access/enviar-correo-action.service';
import { formatDateToDDMMYYYY, validaArray } from 'shared-tsi';
import { PlanillaCxpManagerService } from './planilla-cxp-manager.service';
import { PlanillaCxpImpresionesService } from './planilla-cxp-impresiones.service';


@Injectable({
  providedIn: 'root'
})

export class PlanillaCxpActionsService {

  private planillaCxpManagerService = inject(PlanillaCxpManagerService)
  private readonly planillaCxpService = inject(PlanillaCxpService)
  private readonly adjuntosService = inject(DocumentosAdjuntosActionService)
  private readonly enviarCorreoActionService = inject(EnviarCorreoActionService)
  private readonly impresionesContabilidadService = inject(ImpresionesContabilidadService)
  private readonly impresionesCxpService = inject(PlanillaCxpImpresionesService)
  private readonly alertConfirmacionService = inject(AlertConfirmationService)
  private readonly alertService = inject(AlertService)
  private readonly modalService = inject(NgbModal)
  private readonly toast = inject(ToastService)

  async anular(row: CuentaPagarResponse, planilla: keyCxp, onRefresh: () => void) {
    const motivo = await this.alertConfirmacionService.mostrarModalConfirmacion({
      texto: `Se anulará la planilla: <br><b>N° ${row.planilla}</b>
              Cliente: ${row.razonc ?? 'ND'}
              Fecha: ${formatDateToDDMMYYYY(row.femisi)}`
    })
    if (motivo) {
      const { libro, periodo, mes, secuencia } = row
      this.planillaCxpManagerService.anular(libro, periodo, mes, secuencia, motivo, planilla).subscribe({
        next: () => {
          this.toast.success('Exito', 'Se anuló correctamente la planilla')
          onRefresh()
        },
        error: (err) => { this.alertService.showErrorAlert(err.error) }
      })
    }
  }

  async descontabilizar(row: CuentaPagarResponse, planilla: keyCxp, onRefresh: () => void) {
    const result = await this.alertConfirmacionService.mostrarModalConfirmacion({
      texto: `¿Está seguro de descontabilizar el registro?<br><b>N° ${row.planilla}</b>`,
      showTextarea: false
    })
    if (result) {
      const { libro, periodo, mes, secuencia } = row
      this.planillaCxpManagerService.descontabilizar({ libro, periodo, mes, secuencia }, planilla).subscribe({
        next: () => {
          this.toast.success('Exito', 'Se anuló correctamente la planilla')
          onRefresh()
        },
        error: (err) => { this.alertService.showErrorAlert(err.error) }
      })
    }
  }

  async aprobarDocumento(row: CuentaPagarResponse, planillaKey: keyCxp, onRefresh: () => void, fn?: (result) => void) {
    const { MdAprobarDocumentoComponent } = await import('../../../../../shared/modals/cuentas-cobrar-pagar/features/md-aprobar-documento/md-aprobar-documento.component');
    const { libro, periodo, mes, secuencia, planilla, razonc, asiento } = row

    const asientoTemp = secuencia || asiento;
    
    try {
      const result = await firstValueFrom(this.planillaCxpService.findByPlanilla({ libro, periodo, mes, secuencia: asientoTemp }, planillaKey))
      const { doc_cliente, doc_proveedor, documentos } = result
      if (!validaArray(doc_cliente) && !validaArray(doc_proveedor) && !validaArray(documentos)) {
        this.alertService.showErrorAlert('No hay documentos disponibles para aprobar.')
        return
      }
      
      const _modal = this.modalService.open(MdAprobarDocumentoComponent, configModal('lg'))
      _modal.componentInstance.sender = result
      _modal.componentInstance.planilla = planilla
      _modal.componentInstance.key = planillaKey
      _modal.componentInstance.razonc = razonc
      handleModal(_modal, (data) => fn(data))
      _modal.result.then(data => {
        if (data?.result) {
          onRefresh()
        }
      }, () => { })
    } catch (err) {
      this.alertService.showErrorAlert('No se encontraron datos de la planilla')
    }
  }

  async openDetalleDocumento(row: CuentaPagarResponse, planilla: keyCxp) {
    const { MdVerDetalleCxp } = await import('../modals/feature/md-ver-detalle-cxp/md-ver-detalle-cxp');
    const _modalRef = this.modalService.open(MdVerDetalleCxp, configModal())
    _modalRef.componentInstance.cabecera.set(row)
  }

  openAdjuntos(row: CuentaPagarResponse) {
    this.adjuntosService.openAdjuntosCxp(row)
  }

  printAsientoContabilizadoPDF(row: CuentaPagarResponse) {
    const { libro, periodo, mes, secuencia } = row
    this.impresionesContabilidadService.printAsientoContabilizadoPDF(libro, periodo, mes, secuencia)
  }

  printChequeVoucherPDF(row: CuentaPagarResponse) {
    const { libro, periodo, mes, secuencia } = row
    this.impresionesCxpService.printChequeVoucherPDF(libro, periodo, mes, secuencia)
  }

  printPlanillaPDF(row: CuentaPagarResponse) {
    this.impresionesCxpService.printDetallePagarPDF(row.planilla)
  }

  enviarCorreo(row: CuentaPagarResponse) {
    const { libro, periodo, mes, secuencia } = row
    this.enviarCorreoActionService.enviarCxp({ libro, periodo, mes, asiento: secuencia })
  }
}
