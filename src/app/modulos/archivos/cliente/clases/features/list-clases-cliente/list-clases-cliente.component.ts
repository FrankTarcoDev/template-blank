import { Component, computed, effect, inject, signal } from '@angular/core';
import { ClasesClienteService } from '@cliente/clases/data-access/clases-cliente.service';
import { ClasesClienteResponse } from '@cliente/clases/models/clases-cliente-response';
import { TipoInterlocutorService } from '@configuracion/tipo-interlocutor/data-access/tipo-interlocutor.service';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { MdRegistroGenericoComponent } from '@shared/modals/general/features/md-registro-generico/md-registro-generico.component';
import { ButtonComponent, HeaderComponent, TableAdvanceOptimizadaComponent, DropdownMenuComponent, DobleInputComponent, FormateadorService, DropdownOption, NavTabsComponent, TabItemComponent, handleErrorsApi, AlertErrorService, ToastService, AlertConfirmationService, handleResource, handleModal, configModal, TABLE_EVENTS } from "ng-components-tsi";
import { validaArray, validarVacioAndNull } from 'shared-tsi';
import { CLASECODIGO, dataTabClaseCodigo, getFormularioClaseCodigo, getTitleModalClaseCodigo, mapRenderClaseCodigo, mapTableHeaderClaseCodigo } from '@cliente/clases/utils/constantes';
import { CodigosClienteResponse } from '@cliente/clases/models/codigos-cliente-response';

@Component({
  selector: 'app-list-clases-cliente',
  imports: [ButtonComponent, HeaderComponent, TableAdvanceOptimizadaComponent, DropdownMenuComponent, DobleInputComponent, NavTabsComponent, TabItemComponent],
  templateUrl: './list-clases-cliente.component.html'
})

export default class ListClasesClienteComponent {

  private clasesClienteService = inject(ClasesClienteService)

  private readonly tipoInterlocutorService = inject(TipoInterlocutorService)
  private readonly modalService = inject(NgbModal)
  private readonly formateadorService = inject(FormateadorService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  key = CLASECODIGO

  title = 'Mantenimiento de clases y códigos de interlocutor'
  titleClase = computed(() => !validarVacioAndNull(this.clase()) ? '' : `Clase: ${this.clase()} - ${this.desclase}`)

  tipcli = signal<string>('')
  clase = signal<number>(null)
  desclase: string = ''

  rxTipos = handleResource(() => this.tipoInterlocutorService.findAll())
  lstTipos = computed(() => this.rxTipos.value() ?? [])

  rxClases = handleResource(() => this.clasesClienteService.findAll(this.tipcli()), this.tipcli)

  rxCodigos = handleResource(() => this.clasesClienteService.findAllCodigos(this.tipcli(), this.clase()), this.clase)
  codigoDataList = computed(() => this.processList<CodigosClienteResponse>(this.rxCodigos.value(), CLASECODIGO.CODIGO))

  dataList = computed(() => this.processList<ClasesClienteResponse>(this.rxClases.value(), CLASECODIGO.CLASE))
  tableHeader = mapTableHeaderClaseCodigo
  haveData = computed(() => this.dataList().length > 0)
  condicionCeldas = mapRenderClaseCodigo

  activeTab = signal<CLASECODIGO>(CLASECODIGO.CLASE)
  dataTab = signal(dataTabClaseCodigo)

  opcionesDropdown(row: ClasesClienteResponse | CodigosClienteResponse): DropdownOption[] {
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

  processList<T>(lista: T[], usecase: CLASECODIGO) {
    if (!validaArray(lista)) return []
    return this.formateadorService.procesarLista(lista, this.tableHeader[usecase])
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) {
      this.openRegister(data)
    }
  }

  openRegister(data?: any) {
    const isUpdate = !!data
    const _modalRef = this.modalService.open(MdRegistroGenericoComponent, configModal('md'))
    _modalRef.componentInstance.nameMantenimiento = getTitleModalClaseCodigo(this.activeTab())
    _modalRef.componentInstance.inputs = getFormularioClaseCodigo(this.activeTab())
    _modalRef.componentInstance.sender.situac = 'S'
    _modalRef.componentInstance.isUpdate.set(isUpdate)
    if (isUpdate) {
      this.updateDataModal(_modalRef, data, this.activeTab())
    }
    handleModal(_modalRef, (result: any) => this.save(result, this.activeTab(), isUpdate))
  }

  updateDataModal(modal: NgbModalRef, data: ClasesClienteResponse | CodigosClienteResponse, usecase: CLASECODIGO) {
    if (usecase == CLASECODIGO.CLASE) {
      const dataUpdate = { ...data } as ClasesClienteResponse
      dataUpdate.secuenBool = dataUpdate.secuen == 'S' ? true : false
      dataUpdate.obligaBool = dataUpdate.obliga == 'S' ? true : false
      modal.componentInstance.dataEdit = dataUpdate
    } else {
      const dataUpdate = { ...data } as CodigosClienteResponse
      dataUpdate.swdefaulBool = dataUpdate.swdefaul == 'S' ? true : false
      modal.componentInstance.dataEdit = dataUpdate
    }
  }

  private updateConfig = {
    [CLASECODIGO.CLASE]: {
      adapt: (d: ClasesClienteResponse) => {
        d.secuen = d.secuenBool ? 'S' : 'N'
        d.obliga = d.obligaBool ? 'S' : 'N'
      },
      save: (d: ClasesClienteResponse) => this.clasesClienteService.save(d),
      update: (d: ClasesClienteResponse) => this.clasesClienteService.update(d),
      reload: () => this.rxClases.reload()
    },
    [CLASECODIGO.CODIGO]: {
      adapt: (d: CodigosClienteResponse) => {
        d.swdefaul = d.swdefaulBool ? 'S' : 'N'
        d.clase = this.clase()
      },
      save: (d: CodigosClienteResponse) => this.clasesClienteService.saveCode(d),
      update: (d: CodigosClienteResponse) => this.clasesClienteService.updateCode(d),
      reload: () => this.rxCodigos.reload()
    }
  }

  save(data: any, usecase: CLASECODIGO, isEdit: boolean) {
    const cfg = this.updateConfig[usecase];
    data.tipcli = this.tipcli();
    cfg.adapt(data);
    const api = isEdit ? cfg.update(data) : cfg.save(data);
    const message = isEdit ? 'modificó' : 'registró'
    api.subscribe({
      next: () => { this.toast.success('Éxito', `Se ${message} correctamente.`); cfg.reload() },
      error: err => handleErrorsApi(err, this.alertErrorService)
    })
  }

  openCodes(data: ClasesClienteResponse) {
    const { clase, descri } = data
    this.clase.set(clase)
    this.desclase = descri
    this.activeTab.set(CLASECODIGO.CODIGO)
  }

  changeTipCli() {
    this.clase.set(null)
    this.activeTab.set(CLASECODIGO.CLASE)
  }

  async confirmDelete(data: any) {
    const result = await this.alertConfirmationService.mostrarModalConfirmacion({ texto: '¿Estas seguro de eliminar?', showTextarea: false })
    if (!result) return

    const deleteActions = {
      [CLASECODIGO.CLASE]: {
        api: () => this.clasesClienteService.delete(this.tipcli(), data.clase),
        reload: () => this.rxClases.reload()
      },
      [CLASECODIGO.CODIGO]: {
        api: () => this.clasesClienteService.deleteCode(this.tipcli(), this.clase(), data.codigo),
        reload: () => this.rxCodigos.reload()
      }
    }
    const deleteActionsUnique = deleteActions[this.activeTab()]
    deleteActionsUnique.api().subscribe({
      next: () => {
        this.toast.success('Éxito', 'Se eliminó correctamente')
        deleteActionsUnique.reload()
      },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }
}