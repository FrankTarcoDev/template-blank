import { Component, computed, effect, inject, signal } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { MdRegistroGenericoComponent } from '@shared/modals/general/features/md-registro-generico/md-registro-generico.component';
import { ButtonComponent, HeaderComponent, DropdownMenuComponent, DobleInputComponent, DropdownOption, NavTabsComponent, TabItemComponent, handleErrorsApi, AlertErrorService, ToastService, AlertConfirmationService, handleResource, handleModal, configModal, TABLE_EVENTS, TableUltimateComponent } from "ng-components-tsi";
import { validarVacioAndNull } from 'shared-tsi';
import { ClasesArticuloService } from '../../data-access/clases-articulo.service';
import { SesionService } from 'core-tsi';
import { CLASECODIGO, dataTabClaseCodigo, getFormularioClaseCodigo, getTitleModalClaseCodigo, mapRenderClaseCodigo, mapTableHeaderClaseCodigo } from '../../utils/constantes';
import { ClasesArticuloResponse } from '../../models/clases-articulo-response';
import { CodigosArticuloResponse } from '../../models/codigos-articulo-response';

@Component({
  selector: 'app-list-clases-articulo',
  imports: [ButtonComponent, HeaderComponent, TableUltimateComponent, DropdownMenuComponent, DobleInputComponent, NavTabsComponent, TabItemComponent],
  templateUrl: './list-clases-articulo.component.html'
})

export default class ListClasesArticuloComponent {

  private clasesArticuloService = inject(ClasesArticuloService)

  private readonly modalService = inject(NgbModal)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  key = CLASECODIGO

  title = 'Mantenimiento de clases y códigos de artículo'
  titleClase = computed(() => !validarVacioAndNull(this.clase()) ? '' : `Clase: ${this.clase()} - ${this.desclase}`)

  tipinv = signal<number>(null)
  clase = signal<number>(null)
  desclase: string = ''
  longclase = signal<number>(null)

  rxClases = handleResource(() => this.clasesArticuloService.findAll(this.tipinv()), this.tipinv)
  lstClases = computed(() => this.rxClases.value() ?? [])

  rxCodigos = handleResource(() => this.clasesArticuloService.findAllCodigos(this.tipinv(), this.clase()), this.clase)
  lstCodigos = computed(() => this.rxCodigos.value() ?? [])

  inventariosList = this.sesion.getInventarios()

  tableHeader = mapTableHeaderClaseCodigo
  haveData = computed(() => this.lstClases().length > 0)
  condicionCeldas = mapRenderClaseCodigo

  activeTab = signal<CLASECODIGO>(CLASECODIGO.CLASE)
  dataTab = signal(dataTabClaseCodigo)

  opcionesDropdown(row: ClasesArticuloResponse | CodigosArticuloResponse): DropdownOption[] {
    return [
      {
        icon: 'lista',
        text: 'Codigos',
        condition: this.activeTab() == CLASECODIGO.CLASE,
        action: () => this.openCodes(row)
      },
      {
        icon: 'editar',
        text: 'Modificar',
        action: () => this.openRegister(row)
      },
      {
        icon: 'eliminar',
        text: 'Eliminar',
        action: () => this.confirmDelete(row)
      }
    ]
  }

  constructor() {
    effect(() => {
      if (this.activeTab() == CLASECODIGO.CLASE) {
        this.clase.set(null)
      }
    })
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) this.openRegister(data)
  }

  openRegister(data?: any) {
    const isUpdate = !!data
    const _modalRef = this.modalService.open(MdRegistroGenericoComponent, configModal('md'))
    _modalRef.componentInstance.nameMantenimiento = getTitleModalClaseCodigo(this.activeTab())
    _modalRef.componentInstance.inputs = this.buildForm(this.activeTab(), isUpdate)
    _modalRef.componentInstance.sender.situac = 'S'
    _modalRef.componentInstance.isUpdate.set(isUpdate)
    if (isUpdate) this.updateDataModal(_modalRef, data, this.activeTab())
    handleModal(_modalRef, (result: any) => this.save(result, this.activeTab(), isUpdate))
  }

  updateDataModal(modal: NgbModalRef, data: ClasesArticuloResponse | CodigosArticuloResponse, usecase: CLASECODIGO) {
    if (usecase == CLASECODIGO.CLASE) {
      const dataUpdate = { ...data } as ClasesArticuloResponse
      dataUpdate.secuenBool = dataUpdate.secuen == 'S' ? true : false
      dataUpdate.obligaBool = dataUpdate.obliga == 'S' ? true : false
      dataUpdate.inccertBool = dataUpdate.inccert == 'S' ? true : false
      modal.componentInstance.dataEdit = dataUpdate
    } else {
      const dataUpdate = { ...data } as CodigosArticuloResponse
      dataUpdate.swdefaulBool = dataUpdate.swdefaul == 'S' ? true : false
      modal.componentInstance.dataEdit = dataUpdate
    }
  }

  buildForm(usecase: CLASECODIGO, isUpdate: boolean) {
    const form = structuredClone(getFormularioClaseCodigo(usecase))
    return form.map(f => {
      if (usecase == CLASECODIGO.CODIGO && f.fieldname == 'codigo') {
        return { ...f, maxlen: this.longclase() ?? f.maxlen, disabled: isUpdate ? true : false }
      }
      if (usecase == CLASECODIGO.CLASE && f.fieldname == 'clase' && isUpdate) {
        return { ...f, disabled: true }
      }
      return f
    })
  }

  updateConfig = {
    [CLASECODIGO.CLASE]: {
      adapt: (d: ClasesArticuloResponse) => {
        d.secuen = d.secuenBool ? 'S' : 'N'
        d.obliga = d.obligaBool ? 'S' : 'N'
        d.inccert = d.inccertBool ? 'S' : 'N'
      },
      save: (d: ClasesArticuloResponse) => this.clasesArticuloService.save(d),
      update: (d: ClasesArticuloResponse) => this.clasesArticuloService.update(d),
      reload: () => this.rxClases.reload()
    },
    [CLASECODIGO.CODIGO]: {
      adapt: (d: CodigosArticuloResponse) => {
        d.swdefaul = d.swdefaulBool ? 'S' : 'N'
        d.clase = this.clase()
      },
      save: (d: CodigosArticuloResponse) => this.clasesArticuloService.saveCode(d),
      update: (d: CodigosArticuloResponse) => this.clasesArticuloService.updateCode(d),
      reload: () => this.rxCodigos.reload()
    }
  }

  save(data: any, usecase: CLASECODIGO, isUpdata: boolean) {
    const cfg = this.updateConfig[usecase];
    data.tipinv = this.tipinv()
    cfg.adapt(data);
    const api = isUpdata ? cfg.update(data) : cfg.save(data);
    const message = isUpdata ? 'modificó' : 'registró'
    api.subscribe({
      next: () => { this.toast.success('Éxito', `Se ${message} correctamente.`), cfg.reload() },
      error: err => handleErrorsApi(err, this.alertErrorService)
    })
  }

  openCodes(data: ClasesArticuloResponse) {
    this.clase.set(data.clase)
    this.desclase = data.descri
    this.longclase.set(data.longit)
    this.activeTab.set(CLASECODIGO.CODIGO)
  }

  changeTipInv() {
    this.clase.set(null)
    this.longclase.set(null)
    this.activeTab.set(CLASECODIGO.CLASE)
  }

  async confirmDelete(data: any) {
    const result = await this.alertConfirmationService.mostrarModalConfirmacion({ texto: '¿Estás seguro de eliminar?', showTextarea: false })
    if (!result) return
    const actions = {
      [CLASECODIGO.CLASE]: {
        api: () => this.clasesArticuloService.delete(this.tipinv(), data.clase),
        reload: () => this.rxClases.reload()
      },
      [CLASECODIGO.CODIGO]: {
        api: () => this.clasesArticuloService.deleteCode(this.tipinv(), this.clase(), data.codigo),
        reload: () => this.rxCodigos.reload()
      }
    }
    const action = actions[this.activeTab()]
    action.api().subscribe({
      next: () => {
        this.toast.success('Éxito', 'Se eliminó correctamente')
        action.reload()
      },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }
}