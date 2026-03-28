import { Component } from '@angular/core';
import { MdMantenimientoSubcentroCostoComponent } from '../md-mantenimiento-subcentro-costo/md-mantenimiento-subcentro-costo.component';

@Component({
  selector: 'app-mantenimiento-subcentro-costo',
  imports: [MdMantenimientoSubcentroCostoComponent],
  template: `
  <div class="px-2 py-2">
      <div class="row bg-white rounded-2 shadow-sm py-2">
          <app-md-mantenimiento-subcentro-costo [isModal]="false" />
      </div>
  </div>
  `
})

export default class MantenimientoSubcentroCostoComponent { }
