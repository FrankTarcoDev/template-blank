import { Component, computed, inject, input, signal } from '@angular/core';
import { AlertErrorService, ButtonComponent, DobleInputComponent, DropdownMenuComponent, DropdownOption, handleErrorsApi, ToastService } from 'ng-components-tsi';
import { Location } from '@angular/common';
import { KanbanManagerService } from '../../data-access/kanban-manager.service';
import { KanbanService } from '../../data-access/kanban.service';
import { SesionService } from 'core-tsi';
import { ImpresionesArchivosService } from '@archivos/shared/data-access/impresiones-archivos.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { dataTableDetalleKanban } from '../../utils/datatable';
import { buildDetalleKanbanColumnConfig } from '../../helpers/generate-detalle-config';
import { addItemModalResult } from '@shared/modals/comercial-logistica/helper/result-add-item';
import { RegisterDetalleKanbanService } from '../../data-access/register-detalle-kanban-service';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { FormsModule } from '@angular/forms';
import { TableDetalleComponent } from '@shared/ui/tables/table-detalle/table-detalle.component';
import { mockItems } from '../../utils/mock-data';
import { buttonPropertiesKanbanExcel, optionsDropdownKanbanExcel } from '../../utils/button-properties';
import { DescargasArchivosService } from '@archivos/shared/data-access/descargas-archivos.service';
import { FormDataModel } from '@comercial/shared/models/form-data.model';
import { errorImpresion } from 'shared-tsi';

@Component({
  selector: 'app-register-detalle-kanban',
  imports: [FormsModule, ButtonComponent, DobleInputComponent, TableDetalleComponent, DropdownMenuComponent],
  templateUrl: './register-detalle-kanban.component.html',
  animations: [fadeInOut]
})

export default class RegisterDetalleKanbanComponent {

  private kanbanService = inject(KanbanService)
  private kanbanManagerService = inject(KanbanManagerService)

  private registerDetalleKanbanService = inject(RegisterDetalleKanbanService)

  private readonly descargasArchivosService = inject(DescargasArchivosService)
  private readonly impresionesArchivosService = inject(ImpresionesArchivosService)
  private readonly modalService = inject(NgbModal)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)
  private readonly location = inject(Location)

  codkan = input<string>(null)

  padding = 'pb-2'
  wlabel = 150

  inventariosList = this.sesion.getInventarios()
  almacenesList = this.sesion.getAlmacenes()

  sender = signal({
    codkan: '',
    deskan: '',
    tipinv: null,
    codalm: null
  })

  dtipinv = computed(() => { return this.inventariosList.find(i => i.tipinv == this.sender().tipinv)?.dtipinv })
  desalm = computed(() => { return this.almacenesList.find(a => a.codalm == this.sender().codalm)?.descri })

  detalle = signal<any[]>([])
  haveDetalle = computed(() => this.detalle().length > 0)
  detalleSize = computed(() => this.detalle().length - 1)

  deleteItems = signal<number[]>([])
  itemSelected = computed(() => this.deleteItems().length)

  tableHeaderDetalle: any[] = dataTableDetalleKanban

  altoContainer = 293

  buttonPropertiesKanbanExcel = buttonPropertiesKanbanExcel

  isOpenAdicionar = signal<boolean>(false)
  enterOnArticulo = signal<boolean>(false)

  ngOnInit() {
    this.getKanbanByCodkan()
    buildDetalleKanbanColumnConfig(this)
  }

  getKanbanByCodkan() {
    this.kanbanService.findAll(this.codkan()).subscribe({
      next: (res) => {
        this.sender.set({ ...res[0] })
        this.getDetalleKanbanByCodkan()
      },
      error: (err) => { handleErrorsApi(err, this.alertErrorService), this.return() }
    })
  }

  getDetalleKanbanByCodkan() {
    const { codkan, tipinv, codalm } = this.sender()
    this.kanbanManagerService.findDetalleKanban(codkan, tipinv, codalm).subscribe({
      next: (res) => {
        this.deleteItems.set([])
        this.registerDetalleKanbanService.buildInitialDetails(this.detalle, res)
      },
      error: () => { this.detalle.set([{ ...mockItems }]) }
    })
  }

  return() {
    this.location.back()
  }

  optionsDropdown(): DropdownOption[] {
    const { codkan, tipinv, codalm } = this.sender()
    return optionsDropdownKanbanExcel(
      this.sesion,
      () => this.descargasArchivosService.downloadFormatoDetalleKanbanExcel(codkan, tipinv, codalm, 'Formato blanco detalle kanban.xlsx'),
      () => this.descargasArchivosService.downloadFormatoDetalleKanbanExcel(codkan, tipinv, codalm, 'Detalle kanban.xlsx', true),
      (file, form) => this.importArticulosIsc(file, form)
    )
  }

  importArticulosIsc(file: File, form: FormDataModel) {
    if (!file) {
      this.toast.warning('Advertencia', 'Debe seleccionar un archivo.')
      return
    }
    const { codkan, tipinv, codalm } = this.sender()
    this.kanbanManagerService.importDetalleKanban(form, codkan, tipinv, codalm).subscribe({
      next: () => {
        this.getDetalleKanbanByCodkan()
        this.toast.success('Éxito', 'Se importó correctamente.')
      },
      error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
    })
  }

  printDetallePDF() {
    const { codkan, deskan, tipinv, codalm } = this.sender()
    this.impresionesArchivosService.printDetalleKanbanPDF(codkan, deskan, tipinv, this.dtipinv(), codalm, this.desalm())
  }

  printPedidoPDF() {
    const { codkan, deskan, tipinv, codalm } = this.sender()
    this.impresionesArchivosService.printPedidoKanbanPDF(codkan, deskan, tipinv, this.dtipinv(), codalm, this.desalm())
  }

  onBlurArticulo = (row: any) => {
    if (this.enterOnArticulo()) {
      this.enterOnArticulo.set(false)
      return
    }
    this.handleArticulo(row)
  }

  onEnterArticulo = (row: any) => {
    this.enterOnArticulo.set(true)
    this.handleArticulo(row)
  }

  handleArticulo(row: any) {
    this.registerDetalleKanbanService.handleArticuloKanban(this.sender().tipinv, row.codart)
      .subscribe({
        next: (res) => {
          const { codkan, deskan, tipinv, codalm } = this.sender()
          const item = { codkan, deskan, tipinv, codalm, codart: row.codart, desart: res.descri, cantidmax: 0, cantidmin: 0, swacti: 'N' }
          this.handleSaveDetalle(item)
        },
        error: () => { this.toast.error('Error', 'No se encontró el artículo.') }
      })
  }

  openAddItem() {
    addItemModalResult(this.modalService, this.isOpenAdicionar, (ref) => { ref.isKanban = true },
      (data, close) => {
        const { codkan, deskan, tipinv, codalm } = this.sender()
        const item = { codkan, deskan, tipinv, codalm, codart: data.codart, desart: data.desart, cantidmax: 0, cantidmin: 0, swacti: 'N' }
        this.handleSaveDetalle(item)
        close()
      }
    )
  }

  handleSaveDetalle = (item: any, isUpdate: boolean = false) => {
    const { swacti, codkan, deskan, tipinv, codalm, codart, desart, cantidmin, cantidmax } = item
    const sender = {
      codkan,
      deskan,
      tipinv,
      codalm,
      codart,
      desart,
      cantidmin: isUpdate ? cantidmin : 0,
      cantidmax: isUpdate ? cantidmax : 0,
      swacti: isUpdate ? swacti : 'N'
    }
    const action = isUpdate ? this.kanbanManagerService.updateDetalle(sender) : this.kanbanManagerService.registerDetalle(sender)
    action.subscribe({
      next: () => {
        if (!isUpdate) {
          this.registerDetalleKanbanService.addDetalleKanban(this.detalle, item)
        }
        this.toast.success('Éxito', `${isUpdate ? 'Se modificó' : 'Se registró'} correctamente.`)
        this.getDetalleKanbanByCodkan()
      },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  deleteDetalle = () => {
    const deleteItems = this.deleteItems().map(i => this.detalle()[i]).filter(Boolean)
    deleteItems.forEach(item => {
      this.kanbanManagerService.deleteDetalle(item.codkan, item.tipinv, item.codalm, item.codart).subscribe({
        next: () => {
          this.toast.success('Éxito', `Se eliminó correctamente el artículo ${item.codart}.`)
          this.getDetalleKanbanByCodkan()
        },
        error: err => handleErrorsApi(err, this.alertErrorService)
      })
    })
  }
}