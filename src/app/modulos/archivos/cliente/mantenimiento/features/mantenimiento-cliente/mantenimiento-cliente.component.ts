import { Component, input } from '@angular/core';
import { MdMantenimientoClienteComponent } from "../md-mantenimiento-cliente/md-mantenimiento-cliente.component";
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';

@Component({
    selector: 'app-mantenimiento-cliente',
    imports: [MdMantenimientoClienteComponent],
    template: `
  <div class="px-2 py-2">
      <div class="row bg-white rounded-2 shadow-sm py-2">
          <app-md-mantenimiento-cliente [isModal]="false" [mantenimiento]="mantenimiento()" />
      </div>
  </div>
  `
})

export default class MantenimientoClienteComponent { mantenimiento = input<ARCHIVOS_TYPE>(ARCHIVOS_TYPE.CLIENTE) }
