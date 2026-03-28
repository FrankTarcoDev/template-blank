import { Component } from '@angular/core';
import { MdConsultaClienteComponent } from '../md-consulta-cliente/md-consulta-cliente.component';

@Component({
  selector: 'app-consulta-cliente',
  imports: [MdConsultaClienteComponent],
  template: `
  <div class="px-2 py-2">
      <div class="row bg-white rounded-2 shadow-sm py-2">
          <app-md-consulta-cliente [isModal]="false" />
      </div>
  </div>
  `
})

export default class ConsultaClienteComponent { }
