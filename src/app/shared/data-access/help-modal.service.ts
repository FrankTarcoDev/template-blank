import { inject, Injectable } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CellRendered, configModal, handleModal, TableData } from 'ng-components-tsi';

@Injectable({
  providedIn: 'root'
})
export class HelpModalService {

  private modalService = inject(NgbModal)

  //LIST GENERICO
  async openListGenerico<T>(title:string, data:T[], columns:TableData[], render:CellRendered[] = [], showAlerta:boolean = false, textAlerta:string = '') {
    const { MdListGenericoComponent } = await import('@shared/modals/general/features/md-list-generico/md-list-generico.component')
    const _modalRef = this.modalService.open(MdListGenericoComponent, configModal());
    _modalRef.componentInstance.title = title
    _modalRef.componentInstance.rows.set(data)
    _modalRef.componentInstance.columns.set(columns)
    _modalRef.componentInstance.render = render
    _modalRef.componentInstance.showAlerta.set(showAlerta)
    _modalRef.componentInstance.textAlerta = textAlerta
    handleModal(_modalRef, null)
  }
}
