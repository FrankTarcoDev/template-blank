import { inject, Injectable } from '@angular/core';
import { CotizacionManagerService } from '@comercial/cotizacion/data-access/cotizacion-manager.service';
import { OrdenDevolucionManagerService } from '@comercial/orden-devolucion/data-access/orden-devolucion-manager.service';
import { OrdenPedidoManagerService } from '@comercial/orden-pedido/data-access/orden-pedido-manager.service';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { OrdenCompraManagerService } from 'modulos/logistica/orden-compra/data-access/orden-compra-manager.service';
import { RequerimientoCompraManagerService } from 'modulos/logistica/requerimiento-compra/data-access/requerimiento-compra-manager.service';
import { AlertConfirmationService, AlertErrorService, handleErrorsApi } from 'ng-components-tsi';
import { firstValueFrom } from 'rxjs';
import { to } from 'shared-tsi';

@Injectable({
  providedIn: 'root'
})
export class SharedManagerComercialService {

  private alertError = inject(AlertErrorService)
  private alertConfirm = inject(AlertConfirmationService)

  private readonly manager_cotizacion = inject(CotizacionManagerService)
  private readonly manager_orden_compra = inject(OrdenCompraManagerService)
  private readonly manager_orden_pedido = inject(OrdenPedidoManagerService)
  private readonly manager_orden_devolucion = inject(OrdenDevolucionManagerService)
  private readonly manager_req_compra = inject(RequerimientoCompraManagerService)

  private readonly visarHandlers = {
    [TIPO_DOCUMENTO.COTIZACION]: (numint:number) => this.manager_cotizacion.visar(numint),
    [TIPO_DOCUMENTO.ORDEN_COMPRA]: (numint:number) => this.manager_orden_compra.visar(numint),
    [TIPO_DOCUMENTO.ORDEN_COMPRA_IMPORTACION]: (numint:number) => this.manager_orden_compra.visarImportacion(numint),
    [TIPO_DOCUMENTO.ORDEN_PEDIDO]: (numint:number) => this.manager_orden_pedido.visar(numint),
    [TIPO_DOCUMENTO.ORDEN_DEVOLUCION]: (numint:number) => this.manager_orden_devolucion.visar(numint),
    [TIPO_DOCUMENTO.REQ_COMPRA]: (numint:number) => this.manager_req_compra.visar(numint),
    [TIPO_DOCUMENTO.REQ_COMPRA_IMPORTACION]: (numint:number) => this.manager_req_compra.visarImportacion(numint)
  }

  async fetchVisar(tipdoc: TIPO_DOCUMENTO, numint:number) {
    const fn = this.visarHandlers[tipdoc]
    if(!fn) {
      this.alertError.mostrarModalError(`No se ha definido la operación de visado para el tipo de documento: ${tipdoc}`)
      return false
    }
    const confirm = await this.alertConfirm.mostrarModalConfirmacion({texto: '¿Está seguro de visar el documento?', showTextarea:false})
    if(!confirm) return false
    const [error, _] = await to(firstValueFrom(fn(numint)))
    if(error) {
      handleErrorsApi(error, this.alertError)
      return false
    }
    return true
  }
  
}
