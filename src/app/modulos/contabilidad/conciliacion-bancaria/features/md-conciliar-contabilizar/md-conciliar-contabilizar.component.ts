import { Component, computed, inject, signal } from '@angular/core';
import { InputComponent, ButtonComponent, ToastService, showError } from "ng-components-tsi";
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { PlanCuentas } from '@archivos/plan-cuentas/models/plan-cuentas-model';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { FACTORES } from 'shared-tsi';

export interface DataConciliarContabilizar {
  cuenta: string;
  codflu?: number;
  coduni?: number;
  proyec?: string
}

@Component({
  selector: 'app-md-conciliar-contabilizar',
  imports: [InputComponent, DobleInputBuscarComponent, ButtonComponent],
  templateUrl: './md-conciliar-contabilizar.component.html',
  styles: ``
})
export class MdConciliarContabilizarComponent {
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)
  private readonly modalService = inject(NgbActiveModal)

  haveFlujoCaja = this.sesion.getFactorByKey(FACTORES.tieneFlujoDeCaja.key)

  padding = 'pb-2'
  lstCuentas: PlanCuentas[] = []

  sender: DataConciliarContabilizar = { cuenta: '' }
  cuenta = signal<string>('')
  disabledFlujo = signal<boolean>(false)
  disabledUnidad = signal<boolean>(false)
  disabledProyecto = signal<boolean>(false)

  disabledOK = computed(() => !!this.getValidationError(this.cuenta(), this.disabledFlujo(), this.disabledUnidad(), this.disabledProyecto()))

  close  = () => this.modalService.close()

  valida() {
    const error = this.getValidationError(this.cuenta(), this.disabledFlujo(), this.disabledUnidad(), this.disabledProyecto());

    if(error) return showError(this.toast, error);
    return true
  }
  private getValidationError(cuenta:string, hf:boolean, hu:boolean, hp:boolean): string | null {
    if (!cuenta) {
      return 'Debe seleccionar una cuenta para continuar.';
    }
    if (this.haveFlujoCaja) {
      if (!hf) {
        return 'Debe seleccionar un flujo de caja para continuar.';
      }

      if (!hu) {
        return 'Debe seleccionar una unidad de negocio para continuar.';
      }

      if (!hp) {
        return 'Debe seleccionar un proyecto para continuar.';
      }
    }
    return null;
  }

  save() {
    if (!this.valida()) return
    this.sender.cuenta = this.cuenta()
    this.modalService.close(this.sender)
  }

}


