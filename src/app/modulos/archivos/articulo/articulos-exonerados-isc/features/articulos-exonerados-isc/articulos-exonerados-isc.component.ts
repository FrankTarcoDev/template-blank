
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { ButtonComponent, DobleInputComponent, ToastService, HeaderComponent, AlertErrorService, InputComponent, handleErrorsApi, configModal, handleModal, AlertConfirmationService, handleEmptyResult, TABLE_EVENTS, TableUltimateComponent, DropdownOption, DropdownMenuComponent } from 'ng-components-tsi';
import { errorImpresion, getFirstItem, validaArray } from 'shared-tsi';
import { InventarioSesion, SesionService } from 'core-tsi';
import { dataTableArticulosExonerados, dataTableArticulosIsc } from '../../utils/datatable';
import { keyArchivos } from '@archivos/shared/utils/constantes';
import { titleArchivos } from '@archivos/shared/helpers/obtener-titulo';
import { ArticuloExoneradoIscService } from '../../data-access/articulo-exonerado-isc.service';
import { validationConsultArticulosExonerados, validationConsultArticulosIsc } from '../../utils/validaciones';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { concatMap, from } from 'rxjs';
import { MdRegistroGenericoComponent } from '@shared/modals/general/features/md-registro-generico/md-registro-generico.component';
import { FORM_MANTENIMIENTO_ISC } from '../../utils/configuracion-mantenimiento-isc';
import { buttonPropertiesIscExcel, optionsDropdownIscExcel } from '../../utils/button-properties';
import { DescargasArchivosService } from '../../../../shared/data-access/descargas-archivos.service';
import { FormDataModel } from '@comercial/shared/models/form-data.model';
import { ArticuloExoneradoIscManagerService } from '../../data-access/articulo-exonerado-isc-manager.service';

@Component({
  selector: 'app-articulos-exonerados-isc',
  imports: [ButtonComponent, HeaderComponent, InputComponent, DobleInputComponent, TableUltimateComponent, DropdownMenuComponent],
  templateUrl: './articulos-exonerados-isc.component.html'
})

export default class ArticulosExoneradosIscComponent {

  private articuloExoneradoIscService = inject(ArticuloExoneradoIscService)
  private articuloExoneradoIscManagerService = inject(ArticuloExoneradoIscManagerService)

  private readonly descargasArchivosService = inject(DescargasArchivosService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly modalService = inject(NgbModal)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  type = input<keyArchivos>()

  title = computed(() => titleArchivos(this.type()))
  titleTabla = 'Artículo'

  padding = 'pb-2'
  wlabel = 160

  inventariosList = this.sesion.getInventarios()
  sucursalesList = this.sesion.getSucursales()
  unidadesList = this.sesion.getUnidadesMedida()
  monedasList = this.sesion.getMonedas()
  haveInventarios = computed(() => this.inventariosList.length > 0)

  sender = signal({
    tipinv: null,
    codsuc: null,
    desart: ''
  })

  dataList = signal<any[]>([])
  haveData = computed(() => this.dataList().length > 0)
  tableHeader = computed(() => this.isArticuloExonerado() ? dataTableArticulosExonerados : dataTableArticulosIsc)

  altoContainer = 255

  buttonPropertiesIscExcel = buttonPropertiesIscExcel

  isArticuloExonerado = computed(() => this.type() == keyArchivos.ARTICULOS_EXONERADOS)

  constructor() {
    effect(() => {
      if (this.haveInventarios()) {
        this.getInventoryDefault(this.inventariosList)
      }
    })
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (!this.isArticuloExonerado()) {
      if (usecase == TABLE_EVENTS.RIGHT_CLICK) this.openUpdate(data)
    }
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
    if (!firstItem) return
    this.sender.update(current => ({ ...current, tipinv: firstItem.tipinv }))
  }

  optionsDropdown(): DropdownOption[] {
    return optionsDropdownIscExcel(
      this.sesion,
      () => this.descargasArchivosService.downloadArticuloIscExcel(this.sender().desart, `Lista de artículos ISC.xlsx`),
      (file, form) => this.importArticulosIsc(file, form)
    )
  }

  importArticulosIsc(file: File, form: FormDataModel) {
    if (!file) {
      this.toast.warning('Advertencia', 'Debe seleccionar un archivo.')
      return
    }
    this.articuloExoneradoIscManagerService.importArticulosIsc(form).subscribe({
      next: () => {
        this.findAll()
        this.toast.success('Éxito', 'Se importó correctamente.')
      },
      error: (err) => { errorImpresion(err.error, result => this.alertErrorService.open(result)) }
    })
  }

  validations() {
    if (this.isArticuloExonerado()) {
      return validationConsultArticulosExonerados(this.toast, this.sender(), {
        inventariosList: this.inventariosList,
        sucursalList: this.sucursalesList
      })
    } else {
      return validationConsultArticulosIsc(this.toast, this.sender(), {
        inventariosList: this.inventariosList
      })
    }
  }

  findAll() {
    if (!this.validations()) return
    const { tipinv, codsuc, desart } = this.sender()
    const action = this.isArticuloExonerado() ? this.articuloExoneradoIscService.findArticuloExonerado(tipinv, codsuc) : this.articuloExoneradoIscService.findArticuloIsc(tipinv, desart)
    action.subscribe({
      next: (res) => this.dataList.set(res ?? []),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  async openBuscarArticulosMasivo() {
    const { MdBuscarArticulosMasivoComponent } = await import('../md-buscar-articulos-masivo/md-buscar-articulos-masivo.component')
    const _modalRef = this.modalService.open(MdBuscarArticulosMasivoComponent, configModal('xl'))
    _modalRef.componentInstance.isArticuloExonerado.set(this.isArticuloExonerado())
    _modalRef.componentInstance.sender.update(data => ({ ...data, tipinv: this.sender().tipinv, ...(this.isArticuloExonerado() && { codsuc: this.sender().codsuc }) }))
    handleModal(_modalRef, (result: any[]) => this.save(result))
  }

  async openBuscarMaestroArticulos() {
    const { MdBuscarMaestroArticulosComponent } = await import('../md-buscar-maestro-articulos/md-buscar-maestro-articulos.component')
    const _modalRef = this.modalService.open(MdBuscarMaestroArticulosComponent, configModal('lg'))
    _modalRef.componentInstance.sender.update(data => ({ ...data, tipinv: this.sender().tipinv }))
    handleModal(_modalRef, (result: any[]) => this.save(result))
  }

  save(data: any[], isUpdate?: boolean) {
    if (this.isArticuloExonerado()) {
      from(data).pipe(concatMap(item => this.articuloExoneradoIscService.registerExonerado(item))).subscribe({
        next: () => { },
        complete: () => {
          this.toast.success('Éxito', 'Se registraron correctamente.')
          this.findAll()
        },
        error: (err) => handleErrorsApi(err, this.alertErrorService)
      })
    } else {
      const action = isUpdate ? this.articuloExoneradoIscService.updateIsc(data) : this.articuloExoneradoIscService.registerIsc(data)
      action.subscribe({
        next: () => {
          this.toast.success('Éxito', `${isUpdate ? 'Se modificó' : 'Se registró'} correctamente.`)
          this.findAll()
        },
        error: (err) => handleErrorsApi(err, this.alertErrorService)
      })
    }
  }

  openUpdate(data: any) {
    const _modalRef = this.modalService.open(MdRegistroGenericoComponent, configModal('md'))
    _modalRef.componentInstance.nameMantenimiento = 'artículo con ISC'
    _modalRef.componentInstance.inputs = FORM_MANTENIMIENTO_ISC(this.inventariosList, this.monedasList, this.unidadesList)
    const dataUpdate = { ...data }
    _modalRef.componentInstance.dataEdit = dataUpdate
    _modalRef.componentInstance.isUpdate.set(true)
    handleModal(_modalRef, (result: any) => this.save(result, true))
  }

  async delete(row: any) {
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de eliminar el registro?`,
      showTextarea: false
    })
    if (!motivo) return
    const { tipinv, codsuc, codart } = row
    const action = this.isArticuloExonerado() ? this.articuloExoneradoIscService.deleteExonerado(tipinv, codart, codsuc) : this.articuloExoneradoIscService.deleteIsc(tipinv, codart)
    action.subscribe({
      next: () => {
        this.toast.success('Éxito', 'Se eliminó correctamente')
        this.findAll()
      },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }
}