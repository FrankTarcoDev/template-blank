import { Component } from '@angular/core';
import { MdDocumentosPendientesComponent } from '../md-documentos-pendientes/md-documentos-pendientes.component';

@Component({
  selector: 'app-consulta-documentos-cliente',
  imports: [MdDocumentosPendientesComponent],
  template: `
    <div class="px-2 py-2">
      <div class="row bg-white rounded-2 shadow-sm py-2">
          <app-md-documentos-pendientes [isModal]="false" ></app-md-documentos-pendientes>
      </div>
  </div>
  `,
  styles: ``
})
export default class ConsultaDocumentosClienteComponent {

}
