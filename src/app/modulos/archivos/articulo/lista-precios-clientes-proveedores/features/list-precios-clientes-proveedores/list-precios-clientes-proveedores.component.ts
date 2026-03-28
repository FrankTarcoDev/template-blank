import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { ButtonComponent, DobleInputComponent, ToastService, DropdownMenuComponent, handleSuccessResult, handleEmptyResult, CellRendered, handleModal, configModal, TABLE_EVENTS, HeaderComponent, DropdownOption, AlertConfirmationService, TableUltimateComponent, AlertErrorService, handleResource, handleErrorsApi } from 'ng-components-tsi';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { renderListaPrecioArticulo } from '@shared/utils/general/render-table';
import { errorImpresion, getFirstItem, validaArray, validarVacioAndNull } from 'shared-tsi';
import { InventarioSesion, SesionService } from 'core-tsi';
import { MdRegisterPrecioArticuloComponent } from '../md-register-precio-articulo/md-register-precio-articulo.component';
import { keyArchivos } from '@archivos/shared/utils/constantes';
import { titleArchivos } from '@archivos/shared/helpers/obtener-titulo';
import { ListaPreciosClientesProveedoresService } from '../../data-access/lista-precios-clientes-proveedores.service';
import { DobleInputBuscarComponent } from '../../../../../../shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { validationListaPrecios } from '../../utils/validaciones';
import { buttonPropertiesHerramientasExcel, buttonPropertiesListaPreciosExcel, optionsDropdownHerramientasExcel, optionsDropdownListaPreciosExcel } from '../../utils/button-properties';
import { DescargasArchivosService } from '@archivos/shared/data-access/descargas-archivos.service';
import { FormDataModel } from '@comercial/shared/models/form-data.model';
import { dataTableListaPrecioArticulos } from '../../utils/datatable';
import { ListaPreciosClientesProveedoresManagerService } from '../../data-access/lista-precios-clientes-proveedores-manager.service';
import { ArticuloService } from '@archivos/articulo/mantenimiento/data-access/articulo.service';
import { ListaPrecios } from '@archivos/articulo/mantenimiento/models/articulo-consult-response.model';
import { ListaPrecio } from '../../models/lista-precio.model';

@Component({
  selector: 'app-list-precios-clientes-proveedores',
  imports: [HeaderComponent, ButtonComponent, DobleInputComponent, DobleInputBuscarComponent, TableUltimateComponent, DropdownMenuComponent],
  templateUrl: './list-precios-clientes-proveedores.component.html'
})

export default class ListPreciosClientesProveedoresComponent {

  private listaPreciosClientesProveedoresService = inject(ListaPreciosClientesProveedoresService)
  private listaPreciosClientesProveedoresManagerService = inject(ListaPreciosClientesProveedoresManagerService)
  private articuloService = inject(ArticuloService)

  private readonly descargasArchivosService = inject(DescargasArchivosService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly modalService = inject(NgbModal)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  private readonly listaPrecioKeys: (keyof ListaPrecio)[] = [
    'codtit', 'codart', 'desart', 'codmon', 'precio',
    'desc01', 'desc02', 'desc03', 'desc04', 'desinc',
    'modpre', 'incigv', 'porigv', 'desmax', 'desmaxmon',
    'sku', 'desartcom', 'margen', 'otros', 'flete'
  ]

  type = input<keyArchivos>()

  title = computed(() => titleArchivos(this.type()))
  titleTabla = 'Artículo'

  padding = 'pb-2'
  wlabel = 160

  tipinv = signal<number>(null)
  sender = signal({
    tipinv: null,
    codart: '',
    desart: '',
    codtit: null,
    codprov: '',
    desprov: '',
    soloActivos: true
  })

  dataList = signal<ListaPrecios[]>([])
  tableHeader = dataTableListaPrecioArticulos
  condicionesCeldas: CellRendered[] = [renderListaPrecioArticulo]

  altoContainer = computed(() => this.isPrecioClientes() ? 279 : 310)
  haveData = computed(() => this.dataList().length > 0)

  rxTReference = handleResource(() => this.articuloService.findTreference(this.tipinv(), true), this.tipinv)
  lstTReference = computed(() => this.rxTReference.value() ?? [])
  haveTReference = computed(() => this.lstTReference().length > 0)

  inventariosList = this.sesion.getInventarios()
  titulosList = this.sesion.getSession().tituloListas
  haveInventarios = computed(() => this.inventariosList.length > 0)

  buttonPropertiesListaPreciosExcel = buttonPropertiesListaPreciosExcel
  buttonPropertiesHerramientasExcel = buttonPropertiesHerramientasExcel

  isPrecioClientes = computed(() => this.type() == keyArchivos.LISTA_PRECIOS_CLIENTES)

  constructor() {
    effect(() => {
      this.sender.update(s => ({ ...s, tipinv: this.tipinv() }))
    })
    effect(() => {
      if (this.haveInventarios()) {
        this.getInventoryDefault(this.inventariosList)
      }
    })
    effect(() => {
      this.sender.update(data => ({ ...data, codtit: this.isPrecioClientes() ? (getFirstItem<{ codtit: number }>(this.titulosList)?.codtit ?? 0) : 99999 }))
    })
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

  optionsDropdownListaPrecio(): DropdownOption[] {
    const { codtit, tipinv, codart, desart, codprov } = this.sender()
    return optionsDropdownListaPreciosExcel(
      this.sesion,
      () => this.isPrecioClientes() ?
        this.descargasArchivosService.downloadListaPreciosExcel(codtit, tipinv, codart, desart, codprov, `Lista de precios clientes.xlsx`) :
        this.descargasArchivosService.downloadListaPreciosExcel(codtit, tipinv, codart, desart, codprov, `Lista de precios proveedores.xlsx`),
      (file, form) => this.importListaPrecios(file, form)
    )
  }

  importListaPrecios(file: File, form: FormDataModel) {
    if (!file) {
      this.toast.warning('Advertencia', 'Debe seleccionar un archivo.')
      return
    }
    this.listaPreciosClientesProveedoresManagerService.importListaPrecio(form).subscribe({
      next: () => {
        this.actionPrecios(false)
        this.toast.success('Éxito', 'Se importó correctamente.')
      },
      error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
    })
  }

  optionsDropdownHerramientas(): DropdownOption[] {
    return optionsDropdownHerramientasExcel(
      () => this.openExportarArticulos(),
      () => this.openExportarArticulos(true)
    )
  }

  async openExportarArticulos(obligaClase: boolean = false) {
    const { MdExportarArticulosComponent } = await import('../md-exportar-articulos/md-exportar-articulos.component')
    const _modalRef = this.modalService.open(MdExportarArticulosComponent, configModal('lg'))
    _modalRef.componentInstance.isPrecioClientes.set(this.isPrecioClientes())
    _modalRef.componentInstance.obligaClase.set(obligaClase)
    _modalRef.componentInstance.inventariosList.set(this.inventariosList)
    _modalRef.componentInstance.titulosList.set(this.titulosList)
    _modalRef.componentInstance.sender.update(() => ({ ...this.sender() }))
    if (this.haveTReference() && this.isPrecioClientes()) {
      _modalRef.componentInstance.lstTReference.set(this.lstTReference())
    }
  }

  validations(validate: boolean = true) {
    return validationListaPrecios(this.toast, this.sender(), {
      inventariosList: this.inventariosList,
      titulosList: this.titulosList
    }, this.isPrecioClientes(), validate)
  }

  actionPrecios = (validate: boolean = true) => {
    if (!this.validations(validate)) return
    const { codtit, tipinv, codart, desart, codprov } = this.sender()
    this.listaPreciosClientesProveedoresService.findAll(codtit, tipinv, codart, desart, codprov).subscribe({
      next: (res) => handleSuccessResult(this.dataList, null, res, true, this.tableHeader),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) {
      this.openRegister(data)
    }
  }

  filterListaPrecio(row: any): ListaPrecio {
    const result = {} as ListaPrecio
    this.listaPrecioKeys.forEach((key) => { if (key in row) (result as any)[key] = row[key] })
    return result
  }

  openRegister(row?: ListaPrecio) {
    if (!this.isPrecioClientes()) {
      if (!validarVacioAndNull(this.sender().codprov)) {
        this.toast.warning('Advertencia', 'Debe ingresar un proveedor.')
        return
      }
    }
    const _modalRef = this.modalService.open(MdRegisterPrecioArticuloComponent, configModal('lg'))
    const codtit = this.titulosList.find(t => t.codtit == this.sender().codtit)
    const codmon = codtit?.codmon ?? 'PEN'
    const incigv = codtit?.incigv === 'S'
    const modpre = codtit?.modpre === 'S'
    const isUpdate = !!row
    if (row) {
      const cleanRow = this.filterListaPrecio(row)
      const updateRow = { ...cleanRow, modpre: row.modpre === 'S', incigv: row.incigv === 'S', tipinv: this.tipinv(), codtit: this.sender().codtit }
      _modalRef.componentInstance.sender.set(updateRow)
      _modalRef.componentInstance.isUpdate.set(true)
      _modalRef.componentInstance.disabledArticulo.set(true)
    } else {
      const updateRow = { ...row, tipinv: this.tipinv(), codmon, modpre, incigv, codtit: this.sender().codtit }
      _modalRef.componentInstance.sender.set(updateRow)
    }
    handleModal(_modalRef, (data) => this.save(data, isUpdate))
  }

  save(data: ListaPrecio, isUpdate: boolean) {
    const sender: ListaPrecio = { ...data, modpre: data.modpre ? 'S' : 'N', incigv: data.incigv ? 'S' : 'N' }
    if (!this.isPrecioClientes()) sender.codpro = this.sender().codprov
    const action = isUpdate ? this.listaPreciosClientesProveedoresService.update(sender) : this.listaPreciosClientesProveedoresService.save(sender)
    action.subscribe({
      next: () => {
        this.toast.success('Éxito', `Se ${isUpdate ? 'modificó' : 'registró'} correctamente.`)
        this.actionPrecios(false)
      },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  async delete(row: any) {
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de eliminar el registro?`,
      showTextarea: false
    })
    if (!motivo) return
    this.listaPreciosClientesProveedoresService.delete(row.codtit, row.tipinv, row.codart, row.codpro).subscribe({
      next: () => {
        this.toast.success('Éxito', `Se eliminó correctamente.`)
        this.actionPrecios(false)
      },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }
}