import { Component } from '@angular/core';
import { MdConsultaArticuloComponent } from '../md-consulta-articulo/md-consulta-articulo.component';

@Component({
  selector: 'app-consulta-articulo',
  imports: [MdConsultaArticuloComponent],
  template: `
  <div class="px-2 py-2">
      <div class="row bg-white rounded-2 shadow-sm py-2">
          <app-md-consulta-articulo [isModal]="false" [isDefecto]="true" />
      </div>
  </div>
  `
})

export default class ConsultaArticuloComponent { }
