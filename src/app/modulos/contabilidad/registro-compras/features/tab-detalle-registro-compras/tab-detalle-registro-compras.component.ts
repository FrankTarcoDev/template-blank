import { Component, inject, input } from '@angular/core';
import { DetalleRegistroCompras } from '@contabilidad/registro-compras/models/registro-compras-request';
import { datatableDetalleCompras } from '@contabilidad/registro-compras/utils/datatable-detalle-compras';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ButtonComponent, configModal, TableUltimateComponent } from "ng-components-tsi";
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";

@Component({
  selector: 'app-tab-detalle-registro-compras',
  imports: [ButtonComponent, TableUltimateComponent],
  templateUrl: './tab-detalle-registro-compras.component.html',
  styles: ``
})
export class TabDetalleRegistroComprasComponent {

  private readonly modalService = inject(NgbModal)

  header = datatableDetalleCompras

  detalle = input<DetalleRegistroCompras[]>([])

  readonly = input<boolean>(false)

  async openModal(data?: DetalleRegistroCompras) {

    const {MdRegisterDetalleComprasComponent} = await import('../md-register-detalle-compras/md-register-detalle-compras.component')
    const modalRef = this.modalService.open(MdRegisterDetalleComprasComponent, configModal('md'))
 
  }



}
