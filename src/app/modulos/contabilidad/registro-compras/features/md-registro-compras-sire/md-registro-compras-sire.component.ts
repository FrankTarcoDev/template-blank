import { Component, computed, inject, signal } from '@angular/core';
import { RegistroComprasResponse } from '@contabilidad/registro-compras/models/registro-compras-response';
import { datatableRegistroCompras } from '@contabilidad/registro-compras/utils/datatable';
import { MdGenericoComponent, TableData, PaginadorComponent, ButtonComponent, InputComponent, SelectedRow, TableUltimateComponent } from "ng-components-tsi";
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { fadeInOut, slidePanel } from '@directive/animaciones/fade-animation';
import { NgClass } from '@angular/common';
import { RecursosStore } from '../register-registro-compras/store/recursos.store';
import { DetraccionStore } from '../register-registro-compras/store/detraccion.store';
import { ContabilidadStore } from '@contabilidad/shared/store/contabilidad.store';
import { MdRegistroComprasSireFacade } from './facade/md-registro-compras-sire.facade';

@Component({
  selector: 'app-md-registro-compras-sire',
  imports: [MdGenericoComponent,TableUltimateComponent, PaginadorComponent, ButtonComponent, InputComponent, DobleInputBuscarComponent, NgClass, ],
  templateUrl: './md-registro-compras-sire.component.html',
  styleUrl: './md-registro-compras-sire.component.scss',
  animations:[fadeInOut, slidePanel],
  providers:[RecursosStore, DetraccionStore, ContabilidadStore, MdRegistroComprasSireFacade]
})
export class MdRegistroComprasSireComponent {
  
  readonly rs = inject(RecursosStore)
  readonly ct = inject(ContabilidadStore)

  readonly detraccion = inject(DetraccionStore)
  readonly facade = inject(MdRegistroComprasSireFacade)

  title = 'Documentos Pendientes para Diciembre del 2025'
  dataList = signal<RegistroComprasResponse[]>([])

  dataLen = computed(() => this.dataList().length)

  tableHeader: TableData[] = datatableRegistroCompras
  altoContainer = 400

  wlabel = 100
  padding = 'pb-2'

  selectedRows = signal<SelectedRow<RegistroComprasResponse>[]>([])
  haveSelected = computed(() => this.selectedRows().length > 0)

  showPanel = signal(true)


}
