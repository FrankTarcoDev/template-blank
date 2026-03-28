import { inject, Injectable } from '@angular/core';
import { EstadoCuentaProveedorService } from '@cuentas-pagar/consultas/data-access/estado-cuenta-proveedor.service';
import { AlertErrorService, configModal, handleErrorsApi, ToastService } from 'ng-components-tsi';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { lastValueFrom } from 'rxjs';
import { validaArray } from 'shared-tsi';

@Injectable({
  providedIn: 'root'
})

export class ModalsCxpService {

  private estadoCuentaProveedorService = inject(EstadoCuentaProveedorService)
  private alertErrorService = inject(AlertErrorService)
  private toast = inject(ToastService)
  private modalService = inject(NgbModal)

  async openEstadoCuentaProveedor(codcli: string = '', descli: string = '', disparador: boolean = false) {
    const { MdEstadoCuentaProveedorComponent } = await import('@cuentas-pagar/consultas/features/md-estado-cuenta-proveedor/md-estado-cuenta-proveedor.component')
    const _modal = this.modalService.open(MdEstadoCuentaProveedorComponent, configModal())
    _modal.componentInstance.codcli = codcli
    _modal.componentInstance.descli = descli
    _modal.componentInstance.disabledCli.set(!!codcli)
    _modal.componentInstance.disparador.set(disparador)
  }

  async openDetalleCxpCliente(codcli?: string, solopendientes?: boolean, incdocdes?: boolean, ubicacion?: number, tipo?: number, docu?: number) {
    const { MdDetalleCuentaPagarComponent } = await import('@cuentas-pagar/consultas/features/md-detalle-cuenta-pagar/md-detalle-cuenta-pagar.component');
    try {
      const result = await lastValueFrom(this.estadoCuentaProveedorService.findDetalleCxpByCliente(codcli, solopendientes, incdocdes, ubicacion, tipo, docu))
      if (!validaArray(result)) {
        this.toast.error('Error', 'No se encontrarón resultados')
        return
      }
      const _modal = this.modalService.open(MdDetalleCuentaPagarComponent, configModal())
      _modal.componentInstance.dataList = result
    } catch (err) {
      handleErrorsApi(err, this.alertErrorService)
    }
  }
}