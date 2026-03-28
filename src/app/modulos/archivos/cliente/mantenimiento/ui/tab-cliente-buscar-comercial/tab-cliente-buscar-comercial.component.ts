import { Component, computed, inject, input, signal } from '@angular/core';
import { AlertaComponent, ButtonComponent, InputComponent, ListSituacionesComponent, TableAdvanceComponent, ToastService } from 'ng-components-tsi';
import { CotizacionService } from '@cotizacion/data-access/cotizacion.service';
import { SesionService } from 'core-tsi';
import { SharedComercialLogisticaService } from '@shared/data-access/comercial-logistica/shared-comercial-logistica.service';
import { of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { CotizacionFiltro } from '@cotizacion/models/cotizacion-filtro.model';
import { RecursosService } from '@shared/data-access/recursos.service';
import { fechaActual } from 'shared-tsi';
import { CotizacionResponse } from '@cotizacion/models/cotizacion-response.model';
import { datatableCotizaciones } from '@cotizacion/utils/datatable';
import { datatableOrdenPedido } from '@comercial/orden-pedido/utils/datatable';
import { datatableVentasFacturaGuia } from '@comercial/ventas-factura-guia/utils/datatable';
import { OrdenPedidoService } from '@comercial/orden-pedido/data-access/orden-pedido.service';
import { VentasFacturaGuiaService } from '@comercial/ventas-factura-guia/data-access/ventas-factura-guia.service';

enum PeticionDocumento {
  Cotizacion = 100,
  PEDIDO = 101,
  FACTURA = 1,
  BOLETA = 3
}

@Component({
  selector: 'app-tab-cliente-buscar-comercial',
  imports: [InputComponent, ListSituacionesComponent, ButtonComponent, AlertaComponent, TableAdvanceComponent],
  templateUrl: './tab-cliente-buscar-comercial.component.html'
})

export class TabClienteBuscarComercialComponent {

  private recursosService = inject(RecursosService)
  private readonly sesion = inject(SesionService)
  private cotizacionService = inject(CotizacionService)
  private ordenPedidoService = inject(OrdenPedidoService)
  private ventaService = inject(VentasFacturaGuiaService)
  private sharedComercialLogisticaService = inject(SharedComercialLogisticaService)
  private toast = inject(ToastService)

  codcli = input<string>('')
  tipdoc = input<number>(null)
  tipdocaux = input<number>(null)

  sucursales = signal<any[]>(this.sesion.getSucursales())

  rxTipDoc = rxResource({
    request: this.tipdoc, loader: () => !this.tipdoc() ? of([]) : this.sharedComercialLogisticaService.findSituacionByTipDoc(this.tipdoc())
  })

  dataRequest = signal<CotizacionFiltro>({
    fdesde: this.recursosService.getFechaAnioPasado(),
    fhasta: fechaActual,
    lugemi: -1,
    codven: -1,
    codsuc: this.sesion.getSucursalSelected(),
    situac: '',
    limit: 100,
    offset: 0
  })

  data = signal<CotizacionResponse[] | any[]>([])
  haveData = computed(() => this.data().length > 0)

  tableHeader = {
    [PeticionDocumento.Cotizacion]: datatableCotizaciones,
    [PeticionDocumento.PEDIDO]: datatableOrdenPedido,
    [PeticionDocumento.FACTURA]: datatableVentasFacturaGuia,
    [PeticionDocumento.BOLETA]: datatableVentasFacturaGuia
  }

  peticiones = {
    [PeticionDocumento.Cotizacion]: (data: CotizacionFiltro) => this.cotizacionService.findAll(data),
    [PeticionDocumento.PEDIDO]: (data: CotizacionFiltro) => this.ordenPedidoService.findAll(data),
    [PeticionDocumento.FACTURA]: (data: CotizacionFiltro) => this.ventaService.findAll(data),
    [PeticionDocumento.BOLETA]: (data: CotizacionFiltro) => this.ventaService.findAll(data)
  }

  findAll() {
    const request = this.dataRequest()
    request.codcli = this.codcli()
    request.tipdoc = this.tipdocaux()

    const handler = this.peticiones[this.tipdoc()]

    handler(request).subscribe({
      next: (res) => {
        if (res.length < 1) {
          this.data.set([])
          this.toast.warning('Advertencia', 'No se encontraron resultados.')
          return
        }
        this.data.set(res)
      },
      error: () => {
        this.data.set([])
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
      }
    })
  }

}
