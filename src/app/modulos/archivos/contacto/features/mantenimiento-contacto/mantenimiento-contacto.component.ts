import { Component } from '@angular/core';
import { MdMantenimientoContactoComponent } from "../md-mantenimiento-contacto/md-mantenimiento-contacto.component";

@Component({
  selector: 'app-mantenimiento-contacto',
  imports: [MdMantenimientoContactoComponent],
  template: `
    <div class="px-2 py-2">
      <div class="row bg-white rounded-2 shadow-sm py-2">
          <app-md-mantenimiento-contacto [isModal]="false" />
      </div>
  </div>
  `,
  styles: ``
})
export default class MantenimientoContactoComponent {

}
