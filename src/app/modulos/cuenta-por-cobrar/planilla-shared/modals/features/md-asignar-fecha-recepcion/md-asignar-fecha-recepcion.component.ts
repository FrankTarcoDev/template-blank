import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { PlanillaBancosManagerService } from '@cuentas-cobrar/planilla-bancos/data-access/planilla-bancos-manager.service';
import { PlanillaBancosService } from '@cuentas-cobrar/planilla-bancos/data-access/planilla-bancos.service';
import { PlanillaBancoTipo } from '@cuentas-cobrar/planilla-bancos/utils/constantes';
import { RecursosCxcService } from '@cuentas-cobrar/planilla-shared/data-access/recursos-cxc.service';
import { PlanillaCxcResponse } from '@cuentas-cobrar/planilla-shared/models/planilla-cxc.response';
import { TIPO_ENVIO_LIST } from '@cuentas-cobrar/planilla-shared/ui/utils/constantes';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AlertErrorService, InputComponent, MdGenericoComponent, ToastService } from 'ng-components-tsi';

@Component({
  selector: 'app-md-asignar-fecha-recepcion',
  imports: [MdGenericoComponent,InputComponent],
  templateUrl: './md-asignar-fecha-recepcion.component.html'
})
export class MdAsignarFechaRecepcionComponent {
  private planillaBancosManagerService = inject(PlanillaBancosManagerService)
  private planillaBancosService = inject(PlanillaBancosService)
  private recursosCxcService = inject(RecursosCxcService)
  private activeModal = inject(NgbActiveModal)
  private toast = inject(ToastService)
  private alertErrorService = inject(AlertErrorService)
  cabeceraPlanilla = signal<PlanillaCxcResponse>(null)
  rxOperacionesDocumentos = rxResource({
    loader: ()=> this.recursosCxcService.getOperacionesEnviosBancos()
  })
  lstOperacionesDocumentos = computed(() => this.rxOperacionesDocumentos.value() ?? [])
  tipoEnvioList = TIPO_ENVIO_LIST
  rxPlanilla = rxResource({
    request: () => this.cabeceraPlanilla(),
    loader: ({ request }) => 
      this.planillaBancosService.getByPlanilla(
        request.libro,
        request.periodo,
        request.mes,
        request.secuencia,
        PlanillaBancoTipo.ENVIO_DOCUMENTOS
      )
  });

  sender = linkedSignal({
    source: () => this.rxPlanilla.value(),
    computation: (planilla) => {

      if (!planilla) return null;

      const { cabecera, recepcion } = planilla;
      const { fechaRecepcion, comentario } = recepcion ?? {};

      return {
        planilla: `${cabecera.libro}-${cabecera.periodo}-${cabecera.mes}-${cabecera.secuencia}`,
        libro: cabecera.libro,
        periodo: cabecera.periodo,
        mes: cabecera.mes,
        secuencia: cabecera.secuencia,
        codcob: cabecera.codcob,
        referencia: cabecera.referencia,
        conpag: cabecera.conpag,
        concep: cabecera.concep,
        femisi: cabecera.femisi,
        fechaRecepcion,
        comentario
      };
    }
  });
  onContinuar(){
    const dataSend = {
      libro : this.sender().libro,
      periodo : this.sender().periodo,
      mes : this.sender().mes,
      secuencia: this.sender().secuencia,
      fechaRecepcion : this.sender().fechaRecepcion,
      comentario : this.sender().comentario
    }
   this.planillaBancosManagerService.updateFechaRecepcion(dataSend).subscribe({
    next: () => {
      this.toast.success('Éxito','Se actualizó correctamente.')
      this.activeModal.close()
    },
    error: (error) => {
      this.alertErrorService.mostrarModalError(error.error);
      
    }
   })
  }
}
