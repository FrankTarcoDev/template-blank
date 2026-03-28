
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { ButtonComponent, DobleInputComponent, ToastService, DropdownMenuComponent, MdGenericoComponent, DropdownOption, handleSuccessResult, handleEmptyResult, CellRendered, TableData, handleModal, handleResource, configModal, TABLE_EVENTS, TableUltimateComponent } from 'ng-components-tsi';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { renderMantenimientoArticulo } from '@shared/utils/general/render-table';
import { capitalize, getFirstItem, validaArray } from 'shared-tsi';
import { InventarioSesion, SesionService } from 'core-tsi';
import { ArticuloService } from '../../data-access/articulo.service';
import { ArticuloResponse, TreferenceResponse } from '../../models/articulo-response.model';
import { dataTableMantenimientoArticulos } from '../../utils/datatable';
import { ArticuloRecursosResponse } from '../../models/articulo-recursos-response.model';
import { MdRegisterArticuloComponent } from '../md-register-articulo/md-register-articulo.component';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { AuditoriaTypes } from '@archivos/shared/models/auditoria-type';

@Component({
  selector: 'app-md-mantenimiento-articulo',
  imports: [MdGenericoComponent, ButtonComponent, DobleInputComponent, TableUltimateComponent, DropdownMenuComponent],
  templateUrl: './md-mantenimiento-articulo.component.html'
})

export class MdMantenimientoArticuloComponent {

  private articuloService = inject(ArticuloService)

  private readonly modalService = inject(NgbModal)
  private readonly modalsArchivosService = inject(ModalsArchivosService)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  isModal = input<boolean>(true)
  title = 'Mantenimiento de artículos'
  titleTabla = 'Artículo'

  padding = 'pb-2'
  wlabel = 160

  tipinv = signal<number>(null)
  codart: string = ''
  desart: string = ''

  dataList = signal<ArticuloResponse[]>([])
  tableHeader = signal([...dataTableMantenimientoArticulos])
  condicionesCeldas: CellRendered[] = [renderMantenimientoArticulo]

  altoContainer = computed(() => this.isModal() ? 373 : 271)
  haveData = computed(() => this.dataList().length > 0)

  inventariosList = this.sesion.getInventarios()
  haveInventarios = computed(() => this.inventariosList.length > 0)

  rxTReference = handleResource(() => this.articuloService.findTreference(this.tipinv(), true), this.tipinv)
  lstTReference = computed(() => this.rxTReference.value() ?? [])
  haveTReference = computed(() => this.lstTReference().length > 0)

  constructor() {
    effect(() => {
      if (this.haveInventarios()) {
        this.getInventoryDefault(this.inventariosList)
      }
    })
    effect(() => {
      if (!this.haveTReference()) {
        this.tableHeader.set([...dataTableMantenimientoArticulos])
      } else {
        this.handleListTReference(this.lstTReference())
      }
    })
  }

  optionsDropdown(row: ArticuloResponse): DropdownOption[] {
    return [
      {
        icon: 'editar',
        text: 'Modificar',
        action: () => this.openRegister(row)
      },
      {
        icon: 'trazabilidad',
        text: 'Historial auditoria',
        action: () => this.openAuditoria(row)
      }
    ]
  }

  handleDataRecursos(data: ArticuloRecursosResponse) {
    if (!!!data) return []
    if (!validaArray(data.inventarios)) return []
    return data.inventarios
  }

  getInventoryDefault(list: InventarioSesion[]) {
    if (!validaArray(list)) return
    const defaults = list.filter(item => item.swdefaul == 'S')
    if (defaults.length > 0) {
      this.handleFirstItem(defaults)
      return
    }
    this.handleFirstItem(list)
  }

  handleFirstItem(data: InventarioSesion[]) {
    const firstItem = getFirstItem(data)
    this.tipinv.set(firstItem.tipinv)
  }

  handleListTReference(data: TreferenceResponse[]) {
    const tableHeaderDinamico: TableData[] = data.filter(item => item.desclase).map(item => {
      const desClaseFormat = capitalize(item.desclase)
      return ({ caption: desClaseFormat, fieldname: `descla${item.orden}` })
    })
    const columnasAAgregar = tableHeaderDinamico.filter(col => !dataTableMantenimientoArticulos.some(h => h.fieldname == col.fieldname))
    this.tableHeader.update(current => this.handleItemActivoLast(current, columnasAAgregar))
  }

  handleItemActivoLast(data: TableData[], dinamico: TableData[]) {
    const itemActivo = data.at(-1)
    const sinActivo = data.slice(0, -1)
    return [...sinActivo, ...dinamico, itemActivo]
  }

  actionArticulos = () => {
    this.articuloService.findArticulo(this.tipinv(), this.codart, this.desart).subscribe({
      next: (res) => handleSuccessResult(this.dataList, null, res, true, this.tableHeader()),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) {
      this.openRegister(data)
    }
  }

  openRegister(row?: ArticuloResponse) {
    const _modalRef = this.modalService.open(MdRegisterArticuloComponent, configModal())
    if (row) {
      _modalRef.componentInstance.codart.set(row.codart)
      _modalRef.componentInstance.tipinv.set(row.tipinv)
    } else {
      _modalRef.componentInstance.tipinv.set(this.tipinv())
    }
    handleModal(_modalRef, (data) => this.handleResultModal(data))
  }

  handleResultModal(data: any) {
    const { accion, tipinv, codart } = data
    if (accion == 1) {
      this.openRegister({ tipinv, codart })
    } else {
      this.actionArticulos()
    }
  }

  openAuditoria(row?: ArticuloResponse) {
    this.modalsArchivosService.openAuditoria(AuditoriaTypes.ARTICULO, row)
  }
}
