import { Component, computed, inject, input, signal } from '@angular/core';
import { SharedComercialLogisticaService } from '@shared/data-access/comercial-logistica/shared-comercial-logistica.service';
import { RecursosService } from '@shared/data-access/recursos.service';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { renderEstado } from '@shared/utils/general/render-table';
import { SesionService } from 'core-tsi';
import { OrdenCompraService } from 'modulos/logistica/orden-compra/data-access/orden-compra.service';
import { OrdenCompraFiltro } from 'modulos/logistica/orden-compra/models/orden-compra-filtro.model';
import { OrdenCompraResponse } from 'modulos/logistica/orden-compra/models/orden-compra-response.model';
import { datatableOrdenCompra } from 'modulos/logistica/orden-compra/utils/datatable';
import { handleResource, ToastService, InputComponent, ListSituacionesComponent, AlertaComponent, ButtonComponent, TableAdvanceComponent, CellRendered, DropdownOption, DropdownMenuComponent } from 'ng-components-tsi';
import { applyCellRender, applySwMobile, fechaActual, FORMULARIOS } from 'shared-tsi';

@Component({
  selector: 'app-tab-proveedor-compras',
  imports: [InputComponent, ListSituacionesComponent, AlertaComponent, ButtonComponent, TableAdvanceComponent, DropdownMenuComponent],
  templateUrl: './tab-proveedor-compras.component.html',
  styles: ``
})
export class TabProveedorComprasComponent {
  
  private ordenCompraService = inject(OrdenCompraService)
  private modals = inject(ModalsComercialLogisticaService)
  private sharedComercialLogisticaService = inject(SharedComercialLogisticaService)
  private recursosService = inject(RecursosService)
  private readonly sesion = inject(SesionService)
  private toast = inject(ToastService)

  codcli = input<string>('')
  sucursales = this.sesion.getSucursales()
  rxTipDoc = handleResource(() => this.sharedComercialLogisticaService.findSituacionByTipDoc(105))

  dataRequest = signal<OrdenCompraFiltro>({
    fdesde: this.recursosService.getFechaAnioPasado(),
    fhasta: fechaActual,
    lugemi: 2,
    codven: -1,
    destin: -1,
    codsuc: this.sesion.getSucursalSelected(),
    situac: '',
    limit: 100,
    offset: 0
  })

  data = signal<OrdenCompraResponse[]>([])
  haveData = computed(() => this.data().length > 0)

  header = applySwMobile(applyCellRender(this.sesion.getGrilla(FORMULARIOS.consulta_ordenCompra), datatableOrdenCompra), datatableOrdenCompra)
  
  condicionesCeldas: CellRendered[] = [renderEstado]

  optionsDropdown = (row: OrdenCompraResponse):DropdownOption[] => {
      return [
        { icon:'trazabilidad', text:'Trazabilidad', action:() => this.modals.openTrazabilidad(row.numint) },
        { icon:'trazabilidad', text:'Detalle documento', action:() => this.modals.openDetalleDocumento(row.numint) }
      ]
  }
  
  findAll() {
    const request = this.dataRequest()
    request.codcli = this.codcli()
    this.ordenCompraService.findAll(request).subscribe({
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
