import { Component } from '@angular/core';
import { MdMantenimientoPlanCuentasComponent } from "@archivos/plan-cuentas/features/md-mantenimiento-plan-cuentas/md-mantenimiento-plan-cuentas.component";

@Component({
  selector: 'app-mantenimiento-plan-cuentas',
  imports: [MdMantenimientoPlanCuentasComponent],
  template: `
    <div class="px-2 py-2">
      <div class="row bg-white rounded-2 shadow-sm py-2">
          <app-md-mantenimiento-plan-cuentas [isModal]="false"/>
      </div>
  </div>
  `
})

export default class MantenimientoPlanCuentasComponent { }
