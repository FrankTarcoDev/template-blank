import { Component } from '@angular/core';
import { MdEstadoCuentaClienteComponent } from "../md-estado-cuenta-cliente/md-estado-cuenta-cliente.component";

@Component({
  selector: 'app-estado-cuenta-cliente',
  imports: [MdEstadoCuentaClienteComponent],
  template: `
    <div class="px-2 py-2">
      <div class="row bg-white rounded-2 shadow-sm py-2">
          <app-md-estado-cuenta-cliente [isModal]="false" ></app-md-estado-cuenta-cliente>
      </div>
  </div>
  `,
  styles: ``
})
export default class EstadoCuentaClienteComponent {

}
