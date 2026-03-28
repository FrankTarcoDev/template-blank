import { Component } from '@angular/core';
import { MdMantenimientoTransportistaComponent } from '../md-mantenimiento-transportista/md-mantenimiento-transportista.component';

@Component({
  selector: 'app-mantenimiento-transportista',
  imports: [MdMantenimientoTransportistaComponent],
  template: `
  <div class="px-2 py-2">
      <div class="row bg-white rounded-2 shadow-sm py-2">
          <app-md-mantenimiento-transportista [isModal]="false" />
      </div>
  </div>
  `
})

export default class MantenimientoTransportistaComponent { }
