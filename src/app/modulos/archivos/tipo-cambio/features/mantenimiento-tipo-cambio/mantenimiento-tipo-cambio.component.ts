import { Component } from '@angular/core';
import { MdMantenimientoTipoCambioComponent } from '../md-mantenimiento-tipo-cambio/md-mantenimiento-tipo-cambio.component';

@Component({
  selector: 'app-mantenimiento-tipo-cambio',
  imports: [MdMantenimientoTipoCambioComponent],
  template: `
    <div class="px-2 py-2">
        <div class="row bg-white rounded-2 shadow-sm py-2">
            <app-md-mantenimiento-tipo-cambio [isModal]="false" />
        </div>
    </div>
    `
})

export default class MantenimientoTipoCambioComponent { }
