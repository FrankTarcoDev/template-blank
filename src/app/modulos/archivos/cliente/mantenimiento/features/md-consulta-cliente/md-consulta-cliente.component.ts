import { Component, computed, effect, HostListener, inject, input, linkedSignal, signal } from '@angular/core';
import { InputComponent, MdGenericoComponent, ToastService, ButtonComponent, NavTabsComponent, TabItemComponent, CheckBoxComponent, handleErrorsApi, AlertErrorService, AlertConfirmationService, handleModal, handleSuccessApi, handleResource, configModal } from 'ng-components-tsi';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { ClienteService } from '@cliente/mantenimiento/data-access/cliente.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ClienteResponse } from '@cliente/mantenimiento/models/cliente-response.model';
import { SesionService } from 'core-tsi';
import { fechaActual, MANTENIMIENTO, PERMISOS } from 'shared-tsi';
import { EMPTY, Observable } from 'rxjs';
import { getPartesNombreCliente } from '@cliente/mantenimiento/utils/funciones';
import { validateCliente } from '@cliente/mantenimiento/helper/validacion-form';
import { NgTemplateOutlet } from '@angular/common';
import { FORM_INFO_MANTENIMIENTO_CLIENTE_INPUTS } from '@archivos/cliente/mantenimiento/utils/configuracion';
import { TabClienteTableComponent } from "@cliente/mantenimiento/ui/tab-cliente-table/tab-cliente-table.component";
import { TabClienteCreditosComponent } from "@cliente/mantenimiento/ui/tab-cliente-creditos/tab-cliente-creditos.component";
import { TabClienteBuscarComercialComponent } from "@cliente/mantenimiento/ui/tab-cliente-buscar-comercial/tab-cliente-buscar-comercial.component";
import { MdDocumentosAdjuntosComponent } from "@shared/modals/general/features/md-documentos-adjuntos/md-documentos-adjuntos.component";
import { tabsValidos } from '@cliente/mantenimiento/utils/accesos';
import { DETALLE_CLIENTE } from '@cliente/mantenimiento/utils/constantes';
import { MdConsultaClienteRecursosStore } from './store/md-consulta-cliente.store';
import { buildClienteTitle } from '@cliente/mantenimiento/helper/create-title-register';
import { TabClienteVentasComponent } from "../../ui/tab-cliente-ventas/tab-cliente-ventas.component";
import { TabClienteGuiasRemisionComponent } from "../../ui/tab-cliente-guias-remision/tab-cliente-guias-remision.component";
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';
import { manageWidth } from '@archivos/shared/helpers/manejar-width';
import { TEXTOS } from '@shared/utils/general/textos';

@Component({
  selector: 'app-md-consulta-cliente',
  imports: [MdGenericoComponent, DobleInputBuscarComponent, InputComponent, ButtonComponent, NavTabsComponent, TabItemComponent, NgTemplateOutlet, CheckBoxComponent, TabClienteTableComponent, TabClienteCreditosComponent, TabClienteBuscarComercialComponent, MdDocumentosAdjuntosComponent, TabClienteVentasComponent, TabClienteGuiasRemisionComponent],
  templateUrl: './md-consulta-cliente.component.html',
  providers: [MdConsultaClienteRecursosStore]
})

export class MdConsultaClienteComponent {

  private clienteService = inject(ClienteService)

  readonly recursosStore = inject(MdConsultaClienteRecursosStore)
  private readonly modalService = inject(NgbModal)
  private readonly activeModal = inject(NgbActiveModal, { optional: true })
  private readonly sesion = inject(SesionService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly toast = inject(ToastService)

  isModal = input<boolean>(true)

  isRegister = signal<boolean>(false)
  isUpdate = signal<boolean>(false)
  accesosList = this.sesion.getAccesos().filter(acc => acc.codmod == 0 && acc.codacc?.toString().startsWith('303'))
  titleComputed = computed(() => buildClienteTitle(this.isUpdate(), this.isRegister(), this.sender()))

  wLabel1 = 180
  wLabel2 = signal<number>(window.innerWidth >= 767 ? 130 : this.wLabel1)

  widthResponsive = signal<boolean>(window.innerWidth >= 992)
  clienteSignal = signal<string>('')
  rxCliente = handleResource(() => this.returnObservable(this.clienteSignal()), this.clienteSignal)
  sender = signal<ClienteResponse>({} as ClienteResponse)

  disabledCliente: boolean = false
  allDisabled: boolean = false
  disabledConsulta: boolean = true

  dataTab = linkedSignal(() => this.handleTab(this.isUpdate(), this.isRegister()))
  activeTab = signal<number>(1)

  keysDetalleCliente = DETALLE_CLIENTE
  propiedades = { editaVendedor: true }
  inputs = FORM_INFO_MANTENIMIENTO_CLIENTE_INPUTS

  showTabs = signal(false)

  visibleTabs = computed(() => {
    const tabs = this.dataTab()
    const soloUnTab = !this.isUpdate() && !this.isRegister() && !this.showTabs()
    if (soloUnTab) return tabs.filter(t => t.key == 'general')
    return tabs
  })

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    manageWidth(event, this.wLabel1, this.widthResponsive, this.wLabel2)
  }

  handleTab(update: boolean, registro: boolean) {
    if (update) return tabsValidos(this.accesosList, MANTENIMIENTO.UPDATE)
    if (registro) return tabsValidos(this.accesosList, MANTENIMIENTO.REGISTRO)
    return tabsValidos(this.accesosList, MANTENIMIENTO.CONSULTA)
  }

  constructor() {
    effect(() => {
      const cliente = this.rxCliente.value()
      if (cliente) {
        this.sender.set({ ...cliente })
        this.showTabs.set(true)
      }
    })
  }

  ngOnInit() {
    if (this.isRegister()) {
      this.sender.update(data => ({
        ...data,
        codtpe: 1,
        tident: '01',
        fecing: fechaActual,
        valident: true
      }))
    }
    this.propiedades.editaVendedor = this.sesion.getPropiedadByKey(PERMISOS.modificarVendedorCrudCliente.key)
  }

  returnObservable(param: string): Observable<any> {
    if (this.isRegister()) return EMPTY
    if (!param) return EMPTY
    return this.clienteService.findClienteByCodigo(ARCHIVOS_TYPE.CLIENTE, param)
  }

  processData = (data: any) => {
    this.sender.set({ ...data })
    this.showTabs.set(true)
  }

  manageDisabled() {
    if (this.allDisabled) return true
    if (this.disabledConsulta) return true
    return false
  }

  async openImportar(type: string) {
    const { MdImportaClienteSunatComponent } = await import('@archivos/shared/features/md-importa-cliente-sunat/md-importa-cliente-sunat.component')
    const _modalRef = this.modalService.open(MdImportaClienteSunatComponent, configModal('sm'))
    _modalRef.componentInstance.type = type
    handleModal(_modalRef, (data) => this.resultModal(data, type))
  }

  resultModal(data: any, type: string) {
    const { ruc, ubigeo, direc, razonc } = data
    const mapTpe = { 'sunat': 2, 'dni': 1 }
    const mapTident = { 'sunat': '06', 'dni': '01' }
    this.sender.update(data => ({
      ...data,
      codtpe: mapTpe[type],
      tident: mapTident[type],
      dident: ruc,
      codcli: ruc,
      ubigeo: ubigeo,
      direc1: direc?.substring(0, 95) ?? '',
      razonc: razonc?.substring(0, 75) ?? ''
    }))
    this.assignNombresByRazon(razonc, type)
  }

  getNameTpersona = (codtpe: number) => {
    if (codtpe == 1) return 'Apellidos y nombres'
    return 'Razón social'
  }

  inputRazon = () => {
    const { apepat, apemat, nombre, status } = getPartesNombreCliente(this.sender().razonc)
    if (!status) {
      this.sender.update(data => ({
        ...data,
        apellidopaterno: '',
        apeliidomaterno: '',
        nombres: ''
      }))
      return
    }
    this.sender.update(data => ({
      ...data,
      apellidopaterno: apepat ?? '',
      apeliidomaterno: apemat ?? '',
      nombres: nombre ?? ''
    }))
  }

  assignNombresByRazon(razonc: string, type: string) {
    if (type == 'sunat' && !razonc.startsWith('10')) return
    const { apepat, apemat, nombre } = getPartesNombreCliente(razonc)
    this.sender.update(data => ({
      ...data,
      apellidopaterno: apepat ?? '',
      apeliidomaterno: apemat ?? '',
      nombres: nombre ?? ''
    }))
  }

  save(close?: boolean) {
    const validate = validateCliente(this.sender(), this.inputs, this.toast)
    if (!validate) return
    if (this.isRegister()) {
      this.sender.update(data => ({
        ...data,
        activo: true,
        codpag: 1,
        swmigra: 'N',
        codsec: 0
      }))
    }
    const service$ = this.isUpdate() ? this.clienteService.update(ARCHIVOS_TYPE.CLIENTE, this.sender()) : this.clienteService.save(ARCHIVOS_TYPE.CLIENTE, this.sender())
    service$.subscribe({
      next: (res) => this.handleSuccess(res.codcli, close),
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  handleSuccess(codcli: string, close: boolean) {
    if (this.isUpdate()) {
      this.toast.success('Éxito', `Se modificó correctamente el cliente ${codcli}.`)
      close ? this.activeModal.close(true) : this.rxCliente.reload()
      return
    }
    this.toast.success('Éxito', 'Se registró correctamente.')
    this.isUpdate.set(true)
    this.isRegister.set(false)
    this.clienteSignal.set(codcli)
  }

  async delete() {
    const { codcli } = this.sender()
    const html = `¿Está seguro de eliminar el cliente
              <b>${codcli}</b>?`

    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({ texto: html, showTextarea: false })
    if (!motivo) return

    this.clienteService.delete(ARCHIVOS_TYPE.CLIENTE, codcli).subscribe({
      next: () => { handleSuccessApi(this.toast, () => this.onCancelar(true), `Se eliminó correctamente el cliente ${codcli}.`) },
      error: (err) => { handleErrorsApi(err, this.alertErrorService) }
    })
  }

  cleanData = (event: boolean) => {
    if (!event) {
      this.sender.set({})
      this.showTabs.set(false)
    }
  }

  onCancelar = async (refresh?: boolean) => {
    if (this.isUpdate()) {
      const confirm = await this.confirmClose()
      if (!confirm) return
    }
    this.activeModal.close(refresh)
  }

  async confirmClose() {
    const html = TEXTOS.closeAlert
    return this.alertConfirmationService.mostrarModalConfirmacion({ texto: html, showTextarea: false, focus: false })
  }
}