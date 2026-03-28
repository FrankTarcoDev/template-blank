import { Component, input, model } from '@angular/core';
import { IReferenciaContable } from '@contabilidad/shared/models/referencia-contable.store.interface';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { InputComponent, DobleInputComponent } from "ng-components-tsi";

export interface ConfigReferenciaContable {
  showDescri?:boolean;
  showDirecc?:boolean;
  showTrans?:boolean;
  showVeh?:boolean;
  withTodosSede?:boolean
}

@Component({
  selector: 'app-ui-referencia-contable',
  imports: [DobleInputBuscarComponent, InputComponent, DobleInputComponent],
  templateUrl: './ui-referencia-contable.component.html',
  styles: ``
})
export class UiReferenciaContableComponent {
  padding = input<string>('pb-1');
  wlabel = input<number>(120);
  readonly = input<boolean>(false);
  sender = model<IReferenciaContable>({} as IReferenciaContable)
  onClienteRef = input<(data:any) => void>(null)
  disabledClienteRef = input<(event: any) => void>()
  changeSedeClienteRef = input<() => void>()
  direcciones = input<any[]>([])

  config = input<ConfigReferenciaContable>({ showDescri: true, showDirecc: true, showVeh:false, showTrans:false, withTodosSede:false });

}
