import { Component, inject } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { InputComponent, MdGenericoComponent, showError, ToastService } from 'ng-components-tsi';

@Component({
  selector: 'app-md-replicar-registro',
  imports: [MdGenericoComponent, InputComponent],
  template: `
    <app-md-generico title="Ingrese cantidad de registros" type="1" (continuar)="closeWithCantid()"> 
      <ng-template #body>
        <app-input type="number" [(value)]="cantid" position="end" />
      </ng-template>
    </app-md-generico>
  `
})

export class MdReplicarRegistroComponent {

  private readonly modalService = inject(NgbActiveModal)
  private readonly toast = inject(ToastService)

  cantid: number = null

  closeWithCantid() {
    if (!this.cantid) {
      showError(this.toast, 'Debe ingresar una cantidad.')
      return
    }
    this.modalService.close(this.cantid)
  }
}
