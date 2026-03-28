import { Component } from '@angular/core';
import { MdConsultaProveedorComponent } from '../md-consulta-proveedor/md-consulta-proveedor.component';

@Component({
  selector: 'app-consulta-proveedor',
  imports: [MdConsultaProveedorComponent],
  template: `
    <div class="px-2 py-2">
        <div class="row bg-white rounded-2 shadow-sm py-2">
            <app-md-consulta-proveedor [isModal]="false" />
        </div>
    </div>
    `
})
export default class ConsultaProveedorComponent { }
