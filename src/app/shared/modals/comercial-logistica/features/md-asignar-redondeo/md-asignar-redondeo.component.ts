import { Component, inject, signal } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { InputComponent, MdGenericoComponent } from 'ng-components-tsi';
import { cleanNumber } from 'shared-tsi';

@Component({
  selector: 'app-md-asignar-redondeo',
  imports: [MdGenericoComponent,InputComponent],
  templateUrl: './md-asignar-redondeo.component.html',
  styleUrl: './md-asignar-redondeo.component.scss'
})
export class MdAsignarRedondeoComponent {
  private readonly modalActive = inject(NgbActiveModal)
  importe = signal<number>(0);


  asignarRedondeo() {
    this.modalActive.close(cleanNumber(this.importe()));
  }



}
