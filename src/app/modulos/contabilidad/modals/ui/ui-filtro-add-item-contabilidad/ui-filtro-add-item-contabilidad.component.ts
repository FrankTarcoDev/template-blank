import { Component, computed, inject, input, model, signal } from '@angular/core';
import { TipoDocumentoService } from '@contabilidad/configuracion/tipo-documento/data-access/tipo-documento.service';
import { DetalleMantenerAsiento } from '@contabilidad/mantener-asiento/models/mantener-asiento-request';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { AutocompleteV2Component, handleResource, InputComponent } from "ng-components-tsi";

export interface ConfigFiltroAddItemContabilidad {
  showFecha?:boolean
  showTodos?:boolean
  serieClass?:string;
  numeroClass?:string
}

@Component({
  selector: 'app-ui-filtro-add-item-contabilidad',
  imports: [DobleInputBuscarComponent, AutocompleteV2Component, InputComponent],
  templateUrl: './ui-filtro-add-item-contabilidad.component.html',
  styles: ``
})
export class UiFiltroAddItemContabilidadComponent {

  private tipoDocumentoService = inject(TipoDocumentoService)
  wlabel = 140
  padding = 'pb-2'
  type = input<'contabilidad' | 'cxc'>('contabilidad')

  rxDocumentos = handleResource(() => this.tipoDocumentoService.findAll())
  lstDocumentos = computed(() => this.rxDocumentos.value() ?? [])
  sender = model<DetalleMantenerAsiento>({})

  config = input<ConfigFiltroAddItemContabilidad>({
    showTodos:false,
    showFecha:true,
    serieClass:'col-lg-5',
    numeroClass:'col-lg-4'
  })

}
