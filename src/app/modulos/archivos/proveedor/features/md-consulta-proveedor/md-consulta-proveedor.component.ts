import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, effect, HostListener, inject, input, linkedSignal, signal } from '@angular/core';
import { TabClienteBuscarComercialComponent } from '@cliente/mantenimiento/ui/tab-cliente-buscar-comercial/tab-cliente-buscar-comercial.component';
import { TabClienteTableComponent } from '@cliente/mantenimiento/ui/tab-cliente-table/tab-cliente-table.component';
import { MdDocumentosAdjuntosComponent } from '@shared/modals/general/features/md-documentos-adjuntos/md-documentos-adjuntos.component';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { AlertConfirmationService, AlertErrorService, ButtonComponent, configModal, handleErrorsApi, handleModal, handleResource, handleSuccessApi, InputComponent, MdGenericoComponent, NavTabsComponent, TabItemComponent, ToastService } from 'ng-components-tsi';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { fechaActual, MANTENIMIENTO, PERMISOS, sexos, validaArray } from 'shared-tsi';
import { ClienteResponse } from '@cliente/mantenimiento/models/cliente-response.model';
import { ClienteManagerService } from 'modulos/archivos/cliente-proveedor-shared/data-access/cliente-manager.service';
import { DETALLE_CLIENTE } from '@cliente/mantenimiento/utils/constantes';
import { EMPTY, Observable } from 'rxjs';
import { ClienteService } from '@cliente/mantenimiento/data-access/cliente.service';
import { getPartesNombreCliente } from '@cliente/mantenimiento/utils/funciones';
import { FORM_INFO_MANTENIMIENTO_PROVEEDOR_INPUTS } from '@proveedor/utils/configuracion';
import { CondicionPagoService } from '@configuracion/condicion-pago/data-access/condicion-pago.service';
import { TabProveedorTableComponent } from "@proveedor/ui/tab-proveedor-table/tab-proveedor-table.component";
import { DETALLE_PROVEEDOR } from '@proveedor/utils/constantes';
import { tabsValidos } from '@proveedor/utils/accesos';
import { validateCliente } from '@archivos/cliente/mantenimiento/helper/validacion-form';
import { TabProveedorComprasComponent } from "@archivos/proveedor/ui/tab-proveedor-compras/tab-proveedor-compras.component";
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';
import { manageWidth } from '@archivos/shared/helpers/manejar-width';
import { MdImportaClienteSunatComponent } from '@archivos/shared/features/md-importa-cliente-sunat/md-importa-cliente-sunat.component';
import { TEXTOS } from '@shared/utils/general/textos';

@Component({
  selector: 'app-md-consulta-proveedor',
  imports: [MdGenericoComponent, DobleInputBuscarComponent, InputComponent, ButtonComponent, NavTabsComponent,
    TabItemComponent, NgTemplateOutlet, TabClienteTableComponent,
    TabClienteBuscarComercialComponent, MdDocumentosAdjuntosComponent, TabProveedorTableComponent, TabProveedorComprasComponent],
  templateUrl: './md-consulta-proveedor.component.html'
})

export class MdConsultaProveedorComponent {

  private clienteService = inject(ClienteService)

  private readonly clienteManagerService = inject(ClienteManagerService)
  private readonly condicionPagoService = inject(CondicionPagoService)
  private readonly modalService = inject(NgbModal)
  private readonly activeModal = inject(NgbActiveModal, { optional: true })
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  isModal = input<boolean>(true)

  isRegister = signal<boolean>(false)
  isUpdate = signal<boolean>(false)
  accesosList = this.sesion.getAccesos().filter(acc => acc.codmod == 0 && acc.codacc?.toString().startsWith('203'))

  titleComputed = computed(() => this.isUpdate() ? `Modificar proveedor "${this.sender().codcli ?? ''}-${this.sender().razonc ?? ''}"` :
    (this.isRegister() ? 'Nuevo proveedor' :
      `Consulta de proveedor${this.sender().codcli ? ` "${this.sender().codcli}` : ''
      }${this.sender().codcli && this.sender().razonc
        ? ` - ${this.sender().razonc}"`
        : ''
      }`))

  textAlerta = 'El código solo permite caracteres alfanuméricos, guion (-), punto (.) y slash (/).'
  textAlertaUpdate = 'Usa el botón Guardar para registrar o editar la información.'

  padding = 'pb-2'

  wLabel1 = 180
  wLabel2 = signal<number>(window.innerWidth >= 767 ? 130 : this.wLabel1)

  widthResponsive = signal<boolean>(window.innerWidth >= 992)

  identidadesList = this.sesion.getIdentidades()
  sexoList = sexos

  clienteSignal = signal<string>('')

  rxProveedor = handleResource(() => this.returnObservable(this.clienteSignal()), this.clienteSignal)

  rxRecursos = handleResource(() => this.clienteManagerService.findAllRecursos())

  rxCondiciones = handleResource(() => this.condicionPagoService.findAllCompras())

  lstTPersona = computed(() => this.extractList(this.rxRecursos.value(), 'personas'))
  lstVendedores = computed(() => this.extractList(this.rxRecursos.value(), 'vendedores'))
  lstTituloListas = computed(() => this.extractList(this.rxRecursos.value(), 'tituloListas'))
  lstImpositivos = computed(() => this.extractList(this.rxRecursos.value(), 'impositivos'))
  lstCondiciones = computed(() => this.rxCondiciones.value() ?? [])

  sender = signal<ClienteResponse>({} as ClienteResponse)
  disabledCliente: boolean = false
  allDisabled: boolean = false
  disabledConsulta: boolean = true

  dataTab = linkedSignal(() => this.handleTab(this.isUpdate(), this.isRegister()))
  activeTab = signal<number>(1)

  keysDetalleCliente = DETALLE_CLIENTE
  keysDetalleProveedor = DETALLE_PROVEEDOR
  key = ARCHIVOS_TYPE
  propiedades = { editaVendedor: true }

  inputs = FORM_INFO_MANTENIMIENTO_PROVEEDOR_INPUTS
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
      const proveedor = this.rxProveedor.value()
      if (proveedor) {
        this.sender.set({ ...proveedor })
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

  extractList = (data: any, key: string) => {
    if (!data) return
    if (validaArray(data[key])) {
      return data[key]
    }
    return []
  }

  returnObservable(param: string): Observable<any> {
    if (this.isRegister()) return EMPTY
    if (!param) return EMPTY
    return this.clienteService.findClienteByCodigo(ARCHIVOS_TYPE.PROVEEDOR, param)
  }

  processData(data: any) {
    this.sender.set({ ...data })
    this.showTabs.set(true)
  }

  manageDisabled() {
    if (this.allDisabled) return true
    if (this.disabledConsulta) return true
    return false
  }

  openImportar(type: string) {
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
        codtit: 99999,
        codtitcom: 99999
      }))
    }
    const service$ = this.isUpdate() ? this.clienteService.update(ARCHIVOS_TYPE.PROVEEDOR, this.sender()) : this.clienteService.save(ARCHIVOS_TYPE.PROVEEDOR, this.sender())
    service$.subscribe({
      next: (res) => this.handleSuccess(res.codcli, close),
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  handleSuccess(codcli: string, close: boolean) {
    if (this.isUpdate()) {
      this.toast.success('Éxito', `Se modificó correctamente el proveedor ${codcli}.`)
      close ? this.activeModal.close(true) : this.rxProveedor.reload()
      return
    }
    this.toast.success('Éxito', 'Se registró correctamente.')
    this.isUpdate.set(true)
    this.isRegister.set(false)
    this.clienteSignal.set(codcli)
  }

  async delete() {
    const { codcli } = this.sender()
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de eliminar el proveedor
            <b>${codcli}</b>?`,
      showTextarea: false
    })
    if (motivo) {
      this.clienteService.delete(ARCHIVOS_TYPE.PROVEEDOR, codcli).subscribe({
        next: () => { handleSuccessApi(this.toast, () => this.onCancelar(true), `Se eliminó correctamente el proveedor ${codcli}.`) },
        error: (err) => { handleErrorsApi(err, this.alertErrorService) }
      })
    }
  }

  cleanData(event: boolean) {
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