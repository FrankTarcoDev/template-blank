import { Component, computed, inject, input, model } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { of } from 'rxjs';
import { AlertConfirmationService, AlertErrorService, ButtonComponent, configModal, handleErrorsApi, handleModal, handleResource, handleSuccessApi, TABLE_EVENTS, TableUltimateComponent, ToastService } from 'ng-components-tsi';
import { MdRegisterClasesComponent } from '@archivos/shared/features/md-register-clases/md-register-clases.component';
import { SesionService } from 'core-tsi';
import { FACTORES } from 'shared-tsi';
import { DecimalPipe } from '@angular/common';
import { MdRegistroGenericoComponent } from '@shared/modals/general/features/md-registro-generico/md-registro-generico.component';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';
import { openCrudModal } from '@archivos/shared/helpers/open-crud-modal';
import { canShowUpdate, getRowClass } from '@archivos/shared/helpers/clase-obliga';
import { keyObligaClases } from '@archivos/shared/utils/constantes';
import { ArticuloDetalleService } from '../../data-access/articulo-detalle.service';
import { DETALLE_ARTICULO, mapTableHeaderArticulo } from '../../utils/constantes';
import { Clase } from '../../models/articulo-consult-response.model';
import { ClasesAlternativos, ClasesArticulo, EspecificacionArticulo } from '../../models/articulo.model';
import { FORM_EAN } from '../../utils/configuracion-detalle';

@Component({
  selector: 'app-tab-articulo-table',
  imports: [ButtonComponent, TableUltimateComponent],
  templateUrl: './tab-articulo-table.component.html',
  providers: [DecimalPipe]
})

export class TabArticuloTableComponent {

  private articuloDetalleService = inject(ArticuloDetalleService)

  private readonly modalService = inject(NgbModal)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  isModal = input<boolean>(false)
  isConsult = input<boolean>(false)

  data = model<any[]>([])
  haveData = computed(() => (this.data()?.length ?? 0) > 0)

  key = input<DETALLE_ARTICULO>(DETALLE_ARTICULO.CLASES)
  mapKey = DETALLE_ARTICULO

  keyIdentity = computed(() => {
    const k = this.key()
    if (k == DETALLE_ARTICULO.CLASES || k == DETALLE_ARTICULO.CLASE_ALTERNATIVA) return 'clase'
    if (k == DETALLE_ARTICULO.EAN) return 'item'
    return 'codesp'
  })

  tipinv = input<number>(null)
  codart = input<string>('')

  unidadesList = input<any[]>([])

  rxEspecificaciones = handleResource(() => this.key() == DETALLE_ARTICULO.ESPECIFICACION ? this.articuloDetalleService.findAllEspecificaciones(this.tipinv()) : of([]), this.tipinv)
  lstEspecificaciones = computed(() => this.rxEspecificaciones.value() ?? [])

  tableHeader = mapTableHeaderArticulo

  get tableHeaderPreciosStock(): any[] {
    const key = this.key()
    const decimal = this.sesion.getFactorByKey(FACTORES.numeroDeDecimalesParaPrecioEnComercial.key) ?? 2
    if (key == DETALLE_ARTICULO.LISTA_PRECIOS || key == DETALLE_ARTICULO.STOCK) {
      return this.tableHeader[key].map(col => col.tipo == 'decimal' ? { ...col, decimales: decimal } : col
      )
    }
    return this.tableHeader[key]
  }

  withFiltro = input<boolean>(false)

  alturaTabla = computed(() => {
    const rows = this.data()
    const withFiltro = !this.withFiltro()
    if (withFiltro) return this.isModal() ? 305 : 389
    if (this.isConsult()) return this.isModal() ? 665 : 689
    return rows && rows.length > 8 ? 688 : null
  })

  rowClass = (row: Clase) => getRowClass(row)
  hasClassObligaWithoutCodigo = computed(() => this.hasClassObligaWithoutCodigo(this.data()))
  showUpdate = (row: Clase) => canShowUpdate(row, this.key(), this.mapKey.CLASES, this.data(), keyObligaClases[ARCHIVOS_TYPE.ARTICULO])

  openRegister() {
    if (this.key() == DETALLE_ARTICULO.CLASES) {
      this.openClases()
    } else if (this.key() == DETALLE_ARTICULO.CLASE_ALTERNATIVA) {
      this.openClasesAlternativas()
    } else if (this.key() == DETALLE_ARTICULO.EAN) {
      this.openEANGenerico()
    } else {
      this.openEspecificaciones()
    }
  }

  handleRowEvent(e: { usecase: TABLE_EVENTS, data: any }) {
    if (this.key() == DETALLE_ARTICULO.LISTA_PRECIOS) return
    this.rowEvent(e)
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) this.openUpdate(data)
  }

  openUpdate(data: ClasesArticulo | EspecificacionArticulo | ClasesAlternativos) {
    if (this.key() == DETALLE_ARTICULO.CLASES) {
      this.openClases(data)
    } else if (this.key() == DETALLE_ARTICULO.CLASE_ALTERNATIVA) {
      this.openClasesAlternativas(data)
    } else if (this.key() == DETALLE_ARTICULO.EAN) {
      this.openEANGenerico(data)
    } else {
      this.openEspecificaciones(data)
    }
  }

  openClases(data?: ClasesArticulo) {
    const clases: string[] = this.data().map(item => item.clase?.toString())
    const modalRef = this.modalService.open(MdRegisterClasesComponent, configModal('md'))
    modalRef.componentInstance.type = ARCHIVOS_TYPE.ARTICULO
    modalRef.componentInstance.tipinv = this.tipinv()
    modalRef.componentInstance.clasesList = clases
    if (data) {
      modalRef.componentInstance.type = ARCHIVOS_TYPE.ARTICULO
      modalRef.componentInstance.isUpdate = true
      modalRef.componentInstance.sender.clase = data.clase
      modalRef.componentInstance.clase.set(data.clase)
      modalRef.componentInstance.sender.codigo = data.codigo
    }
    handleModal(modalRef, (result) => this.processData(result, 'clase'))
  }

  async openEspecificaciones(data?: EspecificacionArticulo) {
    const { MdRegisterEspecificacionesComponent } = await import('@articulo/mantenimiento/features/md-register-especificaciones/md-register-especificaciones.component')
    const codigos: number[] = this.data().map(item => item.codesp)
    const modalRef = this.modalService.open(MdRegisterEspecificacionesComponent, configModal('md'))
    modalRef.componentInstance.dataList = this.lstEspecificaciones()
    modalRef.componentInstance.codigosAsignados = codigos
    if (data) {
      modalRef.componentInstance.isUpdate = true
      modalRef.componentInstance.sender.set(data)
    }
    handleModal(modalRef, (result) => this.processData(result, 'codesp'))
  }

  async openClasesAlternativas(data?: ClasesAlternativos) {
    const { MdRegisterClasesAlternativasComponent } = await import('@articulo/mantenimiento/features/md-register-clases-alternativas/md-register-clases-alternativas.component')
    const clases: string[] = this.data().map(item => item.clase?.toString())
    const modalRef = this.modalService.open(MdRegisterClasesAlternativasComponent, configModal('md'))
    modalRef.componentInstance.tipinv = this.tipinv()
    modalRef.componentInstance.title = data ? 'Modificar clase alternativa' : 'Nueva clase alternativa'
    modalRef.componentInstance.unidadesList = this.unidadesList()
    modalRef.componentInstance.clasesList = clases
    if (data) {
      modalRef.componentInstance.isUpdate = true
      modalRef.componentInstance.sender = { ...data }
    }
    handleModal(modalRef, (result) => this.processData(result, 'clase'))
  }

  openEANGenerico(data?: any) {
    openCrudModal<any>({
      component: MdRegistroGenericoComponent, data,
      init: (instance) => {
        instance.inputs = FORM_EAN
        instance.nameMantenimiento = 'EAN'
        if (data) {
          instance.inputs = FORM_EAN.map(input => {
            if (input.fieldname == 'item') {
              return { ...input, disabled: true }
            }
            return input
          })
        }
      },
      updatePredicate: (i, item) => i[this.keyIdentity()] == item[this.keyIdentity()]
    }, this.modalService, this.data)
  }

  processData(dataModal: any, key: 'clase' | 'codesp') {
    const { accion, sender } = dataModal
    this.data.update(data => {
      if (accion == 1) return [...data, sender]
      return data.map(item => item[key] == sender[key] ? { ...sender } : item)
    })
  }

  async confirmDelete(codigo: string) {
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de eliminar el <b>ítem - ${codigo}</b>?`,
      showTextarea: false
    })
    if (!motivo) return
    this.delete(codigo)
  }

  delete(codigo: string) {
    let fetchApi = null
    if (this.key() == DETALLE_ARTICULO.CLASES) {
      fetchApi = this.articuloDetalleService.deleteClase(this.tipinv(), this.codart(), codigo)
    } else if (this.key() == DETALLE_ARTICULO.CLASE_ALTERNATIVA) {
      const item = this.data().find(i => i.clase == codigo)
      fetchApi = this.articuloDetalleService.deleteClaseAlternativa(this.tipinv(), this.codart(), codigo, item.codigo)
    } else if (this.key() === DETALLE_ARTICULO.EAN) {
      fetchApi = this.articuloDetalleService.deleteEan(Number(codigo), this.tipinv(), this.codart())
    } else {
      fetchApi = this.articuloDetalleService.deleteEspecificacion(this.tipinv(), this.codart(), codigo)
    }
    fetchApi.subscribe({
      next: () => {
        handleSuccessApi(this.toast, () => null, `Se eliminó correctamente.`)
        this.data.update(after => after.filter(item => item[this.keyIdentity()] != codigo))
      },
      error: (err: any) => { handleErrorsApi(err, this.alertErrorService) }
    })
  }
}