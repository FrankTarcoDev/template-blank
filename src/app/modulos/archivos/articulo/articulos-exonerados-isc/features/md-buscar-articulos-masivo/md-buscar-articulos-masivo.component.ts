import { Component, computed, effect, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ArticuloDataSender } from '@shared/modals/comercial-logistica/models/datasender';
import { SesionService } from 'core-tsi';
import { AnimatedCheckboxDirective, ButtonComponent, DobleInputComponent, handleEmptyResult, InputComponent, MdGenericoComponent, TableUltimateComponent, ToastService } from 'ng-components-tsi';
import { dataTableArticulosDetalleMasivo, dataTableArticulosMasivo } from '../../utils/datatable';
import { TableDetalleComponent } from '@shared/ui/tables/table-detalle/table-detalle.component';
import { applyHandlers, ItemGenerico } from 'shared-tsi';
import { validationConsultArticulosIsc } from '../../utils/validaciones';
import { ArticuloExoneradoIscManagerService } from '../../data-access/articulo-exonerado-isc-manager.service';

@Component({
  selector: 'app-md-buscar-articulos-masivo',
  imports: [FormsModule, MdGenericoComponent, ButtonComponent, InputComponent, DobleInputComponent, TableUltimateComponent, TableDetalleComponent, AnimatedCheckboxDirective],
  templateUrl: './md-buscar-articulos-masivo.component.html'
})

export class MdBuscarArticulosMasivoComponent {

  private articuloExoneradoIscManagerService = inject(ArticuloExoneradoIscManagerService)

  private readonly modalService = inject(NgbActiveModal)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  accionTemplate = viewChild<TemplateRef<any>>('accionTemplate')

  title = computed(() => this.isArticuloExonerado() ? 'Búsqueda masiva de artículos exonerados' : 'Búsqueda masiva de artículos ISC')

  wlabel = 150

  inventariosList = this.sesion.getInventarios()
  iscList: ItemGenerico[] = [
    { codigo: '01', descri: '01 - Sistema de valor (%)' },
    { codigo: '02', descri: '02 - Sistema de precios de venta al público (%)' },
    { codigo: '03', descri: '03 - Aplicación al monto fijo' }
  ]

  sender = signal({
    tipinv: null,
    codsuc: null,
    desart: ''
  })

  tableHeader = signal<any[]>([])
  tableHeaderDetalle = dataTableArticulosDetalleMasivo

  dataList = signal<any[]>([])
  dataDetalle = signal<ArticuloDataSender[]>([])
  haveDataDetalle = computed(() => this.dataDetalle().length > 0)

  isArticuloExonerado = signal<boolean>(true)

  constructor() {
    effect(() => {
      if (this.accionTemplate()) {
        this.tableHeader.set(this.generateHeader())
      }
    })
  }

  ngOnInit() {
    this.buildConfigDetalle()
  }

  buildConfigDetalle() {
    let columns = [...dataTableArticulosDetalleMasivo]
    if (this.isArticuloExonerado()) columns = columns.filter(col => col.fieldname != 'tipisc' && col.fieldname != 'valor')
    const columnHandlers: Record<string, Partial<any>> = {
      tipisc: { lista: this.iscList }
    }
    applyHandlers(columns, columnHandlers)
    this.tableHeaderDetalle = columns
  }

  generateHeader() {
    const columnBase = dataTableArticulosMasivo
    const columnCheck = { caption: '', fieldname: 'selected', width: 50, template: this.accionTemplate() }
    return [columnCheck, ...columnBase]
  }

  validations() {
    return validationConsultArticulosIsc(this.toast, this.sender(), {
      inventariosList: this.inventariosList
    })
  }

  findAll() {
    if (!this.validations()) return
    const { tipinv, desart } = this.sender()
    this.articuloExoneradoIscManagerService.findArticuloMasivo(tipinv, desart).subscribe({
      next: (res) => {
        this.dataList.set(res)
        this.dataList().forEach(row => row._selected = false)
      },
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  createRow(data: any, event: Event) {
    const inputElement = event.target as HTMLInputElement
    if (inputElement.checked) {
      const size = this.dataDetalle().length
      const { tipinv, codart, descri, coduni } = data
      const item: any = {
        positi: size + 1,
        tipinv: tipinv,
        codart: codart,
        desart: descri,
        coduni: coduni,
        codmon: 'PEN',
        tipisc: '01',
        valor: 1
      }
      if (this.sender().codsuc) item.codsuc = this.sender().codsuc
      this.dataDetalle.update(list => [...list, item])
    }
  }

  deleteItem(row: ArticuloDataSender) {
    this.dataDetalle.update(list => {
      const filtered = list.filter(item => item.positi != row.positi)
      return filtered.map((item, index) => ({ ...item, positi: index + 1 }))
    })
  }

  closeWithData() { this.modalService.close(this.dataDetalle()) }
}