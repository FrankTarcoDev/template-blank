import { Component, computed, inject, input, signal } from '@angular/core';
import { RecursosService } from '@shared/data-access/recursos.service';
import { InventarioSesion, SesionService } from 'core-tsi';
import { InputComponent, ToastService, ButtonComponent, AlertaComponent, TableAdvanceComponent, DobleInputComponent, handleEmptyResult, DropdownOption, DropdownMenuComponent } from "ng-components-tsi";
import { FORMULARIOS, getFirstItem } from 'shared-tsi';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { dataTableVentasCliente } from '../../utils/datatable';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { ArticuloDetalleService } from '@archivos/articulo/mantenimiento/data-access/articulo-detalle.service';
import { ArticuloFiltro } from '@archivos/articulo/mantenimiento/models/articulo-filtro.model';

@Component({
  selector: 'app-tab-cliente-ventas',
  imports: [InputComponent, ButtonComponent, AlertaComponent, TableAdvanceComponent, DobleInputComponent, DobleInputBuscarComponent, DropdownMenuComponent],
  templateUrl: './tab-cliente-ventas.component.html'
})

export class TabClienteVentasComponent {

  private articuloDetalleService = inject(ArticuloDetalleService)

  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly recursos = inject(RecursosService)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  codcli = input<string>('')

  sucursalesList = this.sesion.getSucursales()
  inventariosList = this.sesion.getInventarios()

  dataRequest = signal<ArticuloFiltro>({
    tipinv: null,
    codart: null,
    codalm: null,
    fdesde: this.recursos.getFechaPeriodoAnterior(),
    fhasta: this.recursos.getFechaActual(),
    codcli: '',
    codsuc: this.sesion.getSucursalSelected(),
    situac: '',
    limit: 100,
    offset: 0
  })

  desart = signal<string>('')
  disabledAll = signal<boolean>(true)

  data = signal<any[]>([])
  haveData = computed(() => this.data().length > 0)

  opcionesDropdown(row: any): DropdownOption[] {
    return [
      {
        icon: 'agregar',
        text: 'Detalle documento',
        action: () => this.modalsComercialLogisticaService.openDetalleDocumento(row.numint)
      },
      {
        icon: 'trazabilidad',
        text: 'Trazabilidad',
        action: () => this.modalsComercialLogisticaService.openTrazabilidad(row.numint)
      }
    ]
  }

  checkTodos(result: boolean) {
    if (result) {
      this.dataRequest.update(current => ({ ...current, tipinv: null, codart: '' }))
      this.desart.set('')
      return
    }
    this.dataRequest.update(current => ({ ...current, tipinv: this.getFirstTinpinv() }))
  }

  getFirstTinpinv() {
    const item = getFirstItem<InventarioSesion>(this.inventariosList)
    return item ? item.tipinv : null
  }

  withTotalizables = (columns: any[]) => columns.map(col => ({ ...col, totalizable: ['pretotsol', 'pretotdol', 'cantid'].includes(col.fieldname) }))
  headerDefault = this.sesion.getGrilla(FORMULARIOS.modal_consulta_cliente) || dataTableVentasCliente
  tableHeader = this.withTotalizables(this.headerDefault)

  findAll() {
    const request = this.dataRequest()
    request.codcli = this.codcli()
    this.articuloDetalleService.findVentasByArticulo(request).subscribe({
      next: (res) => this.data.set(res),
      error: () => handleEmptyResult(this.data, null, this.toast)
    })
  }
}