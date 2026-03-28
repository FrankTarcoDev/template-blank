import { Component } from '@angular/core';
import { MdMantenimientoArticuloComponent } from '../md-mantenimiento-articulo/md-mantenimiento-articulo.component';

@Component({
  selector: 'app-mantenimiento-articulo',
  imports: [MdMantenimientoArticuloComponent],
  template: `
  <div class="px-2 py-2">
      <div class="row bg-white rounded-2 shadow-sm py-2">
          <app-md-mantenimiento-articulo [isModal]="false" />
      </div>
  </div>
  `
})

export default class MantenimientoArticuloComponent { }
