import { Component, computed, inject, input } from '@angular/core';
import { AlertConfirmationService, AlertErrorService, ButtonComponent, CellRendered, configModal, handleErrorsApi, handleModal, handleResource, InputConfig, TABLE_EVENTS, TableAdvanceComponent, ToastService } from 'ng-components-tsi';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { renderCodigoCliente, renderProveedorClaseArticulo } from '@shared/utils/general/render-table';
import { DETALLE_PROVEEDOR, mapTableHeaderProveedor } from '../../utils/constantes';
import { ProveedorDetalleService } from '@proveedor/data-access/proveedor-detalle.service';
import { FORM_CLASE_ARTICULO } from '@proveedor/utils/configuracion-detalle';
import { ProveedorClaseArticulo } from '@proveedor/models/proveedor-clase-articulo';
import { ProveedorRegistroCompras } from '@proveedor/models/proveedor-registro-compras';
import { fadeInOut } from '@directive/animaciones/fade-animation';

@Component({
  selector: 'app-tab-proveedor-table',
  imports: [TableAdvanceComponent, ButtonComponent],
  templateUrl: './tab-proveedor-table.component.html',
  animations:[fadeInOut]
})

export class TabProveedorTableComponent {

  private proveedorDetalleService = inject(ProveedorDetalleService)

  private readonly modalService = inject(NgbModal)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  isUpdate = input<boolean>(false)

  codigo = input<string>()

  key = input<DETALLE_PROVEEDOR>(DETALLE_PROVEEDOR.CLASE_ARTICULLO)
  keyDetalle = DETALLE_PROVEEDOR

  rxList = handleResource(() => this.proveedorDetalleService.findAll(this.key(), this.codigo()), this.key)
  dataList = computed(() => this.rxList.value() ?? [])
  haveData = computed(() => this.dataList().length > 0)

  tableHeader = computed(() => mapTableHeaderProveedor[this.key()])
  condicionesCeldas: CellRendered[] = [renderCodigoCliente, renderProveedorClaseArticulo]

  private readonly mapActions = {
    [DETALLE_PROVEEDOR.CLASE_ARTICULLO]: {
      save: (dataModal: ProveedorClaseArticulo) => this.proveedorDetalleService.saveClase(dataModal),
      update: (dataModal: ProveedorClaseArticulo) => this.proveedorDetalleService.updateClase(dataModal),
    },
    [DETALLE_PROVEEDOR.REGISTRO_COMPRAS]: {
      save: (dataModal: ProveedorRegistroCompras) => this.proveedorDetalleService.saveDefectoCompras(dataModal),
      update: (dataModal: ProveedorRegistroCompras) => this.proveedorDetalleService.updateDefectoCompras(dataModal)
    }
  }

  private readonly mapDelete = {
    [DETALLE_PROVEEDOR.CLASE_ARTICULLO]: (codpro: string, clase: number, codigo: string) => this.proveedorDetalleService.deleteClase(codpro, clase, codigo),
    [DETALLE_PROVEEDOR.REGISTRO_COMPRAS]: (codpro: string, clase: number) => this.proveedorDetalleService.deleteDefectoCompras(codpro, clase)
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) {
      this.openRegister(data)
    }
  }

  getFieldsClaseArticulo = (update:boolean):InputConfig[] => {
    const keys = ['clase', 'codigo']
    return !update ? FORM_CLASE_ARTICULO : FORM_CLASE_ARTICULO.map(f => ({...f, disabled: keys.includes(f.fieldname)}))
  } 

  async openClaseArticulo(data?: ProveedorClaseArticulo) {
    const isUpdate = !!data
    const {MdRegistroGenericoComponent} = await import('@shared/modals/general/features/md-registro-generico/md-registro-generico.component')
    const _modalRef = this.modalService.open(MdRegistroGenericoComponent, configModal('md'))
    _modalRef.componentInstance.inputs = this.getFieldsClaseArticulo(isUpdate)
    _modalRef.componentInstance.nameMantenimiento = 'clase de articulo'
    _modalRef.componentInstance.isUpdate.set(isUpdate)
    _modalRef.componentInstance.sender.situac = 'S'
    _modalRef.componentInstance.sender.clase = 1
    if(isUpdate) {
      _modalRef.componentInstance.dataEdit = data
    }
    handleModal(_modalRef, (result) => this.processData(result, isUpdate))
  }

  async openDefectoCompras(data?: ProveedorRegistroCompras) {
    const isUpdate = !!data
    const {MdRegistroDefectoComprasComponent} = await import('@proveedor/features/md-registro-defecto-compras/md-registro-defecto-compras.component')
    const _modalRef = this.modalService.open(MdRegistroDefectoComprasComponent, configModal('md'))
    const extraerClases = this.dataList().map(item => item.clase)
    _modalRef.componentInstance.codcli = this.codigo()
    _modalRef.componentInstance.usedClases = extraerClases
    if(isUpdate) {
      _modalRef.componentInstance.dataEdit = data
    }
    handleModal(_modalRef, (result:boolean) =>  this.processDefectoCompras(result) )
  }

  processDefectoCompras(result:boolean) {
    if(!result) return
    this.rxList.reload()
  }

  openRegister(data?: any) {
    if (this.key() === DETALLE_PROVEEDOR.CLASE_ARTICULLO) {
      this.openClaseArticulo(data)
      return
    }
    if (this.key() === DETALLE_PROVEEDOR.REGISTRO_COMPRAS) {
      this.openDefectoCompras(data)
      return
    }
  }

  processData(dataModal: ProveedorClaseArticulo | ProveedorRegistroCompras, isEdit: boolean) {
    if (!isEdit) {
      dataModal.tipcli = 'B'
      dataModal.codcli = this.codigo()
      dataModal.clase = Number(dataModal.clase)
    }

    const actions = this.mapActions[this.key()]
    const api = isEdit ? actions.update(dataModal) : actions.save(dataModal)

    api.subscribe({
      next: () => {
        this.toast.success('Éxito', `Se ${isEdit ? 'modificó' : 'registró'} correctamente`)
        this.rxList.reload()
      }, error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  async delete(row: any) {
    const { clase, codigo } = row
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de eliminar el <b>item - ${codigo ?? clase}</b>?`,
      showTextarea: false
    })
    if (motivo) {
      this.mapDelete[this.key()](this.codigo(), clase, codigo).subscribe({
        next: () => this.handleSuccesDelete(),
        error: (err) => handleErrorsApi(err, this.alertErrorService)
      })
    }
  }

  handleSuccesDelete() {
    this.toast.success('Éxito', `Se eliminó correctamente.`)
    this.rxList.reload()
  }
}
