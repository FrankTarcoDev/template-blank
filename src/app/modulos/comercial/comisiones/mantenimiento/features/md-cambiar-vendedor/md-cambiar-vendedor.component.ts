import { Component, effect, inject, model, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { DobleInputComponent, MdGenericoComponent, ToastService } from 'ng-components-tsi';
import { validationsCambiarVendedor } from '../../utils/validaciones';

@Component({
  selector: 'app-md-cambiar-vendedor',
  imports: [MdGenericoComponent, DobleInputComponent],
  template: `
    <app-md-generico title="Cambiar vendedor" type="1" (continuar)="closeWithData()">
      <ng-template #body>
          <div class="col-12">
              <app-doble-input label="Vendedor actual" [tipoInput2]="2" [wlabel]="wlabel"
                  [(value)]="sender().codvenactual" [lista]="vendedoresList" keyCodigo="codven" keyDescri="descven"
                  [disabled1]="true" [disabled2]="true" />
          </div>

          <div class="col-12 mt-2">
              <app-doble-input label="Vendedor nuevo" listName="vendedor" [tipoInput2]="2" [wlabel]="wlabel"
                  [(value)]="sender().codvennuevo" [lista]="vendedoresList" [withTodos]="false" keyCodigo="codven"
                  keyDescri="descven" [validaLista]="true" />
          </div>
      </ng-template>
    </app-md-generico>
  `
})

export class MdCambiarVendedorComponent {

  private readonly modalService = inject(NgbActiveModal)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  wlabel = 160

  vendedoresList = this.sesion.getVendedores()

  sender = signal<any>({
    codvenactual: null,
    codvennuevo: null
  })
  codvenactual = model<number>(0)

  constructor() {
    effect(() => {
      this.sender.update(data => ({ ...data, codvenactual: this.codvenactual() }))
    })
  }

  validations() {
    return validationsCambiarVendedor(this.toast, this.sender(), {
      vendedoresList: this.vendedoresList
    })
  }

  closeWithData() {
    if (!this.validations()) return
    this.modalService.close(this.sender().codvennuevo)
  }
}
