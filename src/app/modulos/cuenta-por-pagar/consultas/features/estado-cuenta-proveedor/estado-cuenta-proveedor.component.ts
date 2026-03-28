import { Component } from '@angular/core';
import { MdEstadoCuentaProveedorComponent } from '../md-estado-cuenta-proveedor/md-estado-cuenta-proveedor.component';


@Component({
  selector: 'app-estado-cuenta-proveedor',
  imports: [MdEstadoCuentaProveedorComponent],
  template: `
    <div class="px-2 py-2">
      <div class="row bg-white rounded-2 shadow-sm py-2">
          <app-md-estado-cuenta-proveedor [isModal]="false" ></app-md-estado-cuenta-proveedor>
      </div>
  </div>
  `,
  styles: ``
})
export default class EstadoCuentaProveedorComponent {


}
