import { DatePipe, DecimalPipe, NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AlertConfirmationService, AlertService, DobleInputComponent, InputComponent, MdGenericoComponent, ToastService, NavTabsComponent, TabItemComponent, DropdownOption, DropdownMenuComponent, TableUltimateComponent } from 'ng-components-tsi';
import { allMesesObj } from 'shared-tsi';
import { DocumentosAdjuntosActionService } from '../../../../data-access/documentos-adjuntos-action.service';
import { dataTableAprobacionAplicaciones, dataTableAprobacionDocumentos, dataTableAprobacionOperaciones, dataTableAprobacionPagar } from '../../../general/utils/datatable-aprobacion';
import { PlanillaCxpService } from '../../../../../modulos/cuenta-por-pagar/planilla/planilla-shared/data-access/planilla-cxp.service';
import { DetalleCuentaPagar, PlanillaRequest } from '../../../../../modulos/cuenta-por-pagar/planilla/planilla-shared/models/cuenta-cobrar-pagar.request';
import { keyCxp } from '../../../../../modulos/cuenta-por-pagar/planilla/planilla-shared/utils/constantes';
import { PlanillaCxpManagerService } from '../../../../../modulos/cuenta-por-pagar/planilla/planilla-shared/data-access/planilla-cxp-manager.service';

@Component({
  selector: 'app-md-aprobar-documento',
  imports: [MdGenericoComponent, InputComponent,
    NgTemplateOutlet, NavTabsComponent, TabItemComponent, DecimalPipe, DatePipe, TableUltimateComponent, DropdownMenuComponent],
  templateUrl: './md-aprobar-documento.component.html'
})

export class MdAprobarDocumentoComponent {

  // private contratoService = inject(ContratoService)
  private alertConfirmationService = inject(AlertConfirmationService)
  private readonly adjuntoService = inject(DocumentosAdjuntosActionService)
  private planillaCxpManagerService = inject(PlanillaCxpManagerService)

  private alertService = inject(AlertService)
  private toast = inject(ToastService)
  private modalService = inject(NgbActiveModal)

  title = signal<string>('Aprobación de documento')
  padding = 'pb-1'
  wlabel = 160

  sender: any = {}
  key: keyCxp
  planilla = ''
  razonc = ''
  comentario: string = ''
  
  activeTab = signal<number>(1)
  dataTab = signal<any>({
    pagar: { title: 'Cuentas por pagar', active: 1 },
    cobrar: { title: 'Cuentas por cobrar', active: 2 },
    operacion: { title: 'Operaciones', active: 3 },
    aplicacion: { title: 'Aplicaciones', active: 4 },
  })

  mapMeses = allMesesObj
  tableHeaderCxp = dataTableAprobacionPagar
  tableHeaderOpera = dataTableAprobacionOperaciones
  tableHeaderAplica = dataTableAprobacionAplicaciones
  tableHeaderDocumento = dataTableAprobacionDocumentos

  resultadoDocumento = computed(() =>
    this.sender?.documentos.reduce(
      (total, { importe }) => total + (Number(importe) || 0),
      0
    )
  );

  ngOnInit() {
    console.log('sender', this.sender)
  }

  opcionesDropdown(row: DetalleCuentaPagar): DropdownOption[] {
    return [
      { icon: 'trazabilidad', text: 'Documentos adjuntos', condition: this.condicionAdjuntos(row), action: () => this.documentosAdjuntos(row) },
      { icon: 'trazabilidad', text: 'Documentos adjuntos', action: () => this.documentosAdjuntos(row) },
    ]
  }

  condicionAdjuntos(row: DetalleCuentaPagar) {
    if (row.tipo == 135 && row.numintref) return true
    if (row.tipo == 601) return true
    return false
  }

  documentosAdjuntos(row: DetalleCuentaPagar) {
    const { libro, periodo, mes, secuencia } = row
    this.adjuntoService.openAdjuntosCxp({ libro, periodo, mes, secuencia })
  }

  async aprobar() {
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de aprobar el documento?`,
      showTextarea: false
    })
    if (motivo) {
      const { libro, periodo, mes, secuencia } = this.sender.cabecera
      this.planillaCxpManagerService.aprobar({ libro, periodo, mes, secuencia, situac: 'B', observ: this.comentario }).subscribe({
        next: () => {
          this.toast.success('Éxito', 'Se aprobó correctamente.')
          this.modalService.close({ action: 'APROBAR', result: true })
        },
        error: (err) => {
          this.alertService.showErrorAlert(err.message)
        }
      })
    }
  }

  async anular() {
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `Se anulará la planilla: <br><b>N° ${this.planilla}</b>
              Cliente: ${this.razonc ?? 'ND'}`
    })
    if (motivo) {
      const { libro, periodo, mes, secuencia } = this.sender.cabecera
      this.planillaCxpManagerService.anular(libro, periodo, mes, secuencia, motivo, keyCxp.PLANILLA_PAGO).subscribe({
        next: () => {
          this.toast.success('Exito', 'Se anuló correctamente la planilla')
          this.modalService.close({ action: 'ANULAR', result: true })
        },
        error: (err) => {
          this.alertService.showErrorAlert(err.error)
        }
      })
    }
  }
}