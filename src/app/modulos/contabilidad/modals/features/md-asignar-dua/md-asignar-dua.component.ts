import { Component, inject } from '@angular/core';
import { AssignDua } from '@contabilidad/modals/models/assign-dua.model';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { MdGenericoComponent, DobleInputComponent } from "ng-components-tsi";

const DOCUMENTOS_DUA = new Set(['50', '51', '52', '53'])

@Component({
  selector: 'app-md-asignar-dua',
  imports: [MdGenericoComponent, DobleInputComponent],
  templateUrl: './md-asignar-dua.component.html',
  styles: ``
})
export class MdAsignarDuaComponent {
  private readonly sesion = inject(SesionService)
  private readonly modalService = inject(NgbActiveModal)
  
  padding = 'pb-2'
  wlabel = 120;
  title = 'Relaciona comprobante a DUA'

  sender:AssignDua = {}
  lstDocumes = this.sesion.getValue('tDocumes', []).filter( d => DOCUMENTOS_DUA.has(d.codigo))

  save() {
    this.modalService.close(this.sender)
  }

}
