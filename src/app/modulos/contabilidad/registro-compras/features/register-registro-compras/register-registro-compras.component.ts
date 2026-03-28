import { ChangeDetectionStrategy, Component, computed, effect, HostListener, inject, input, signal } from '@angular/core';
import { ButtonComponent, DropdownMenuComponent, InputComponent, BadgeComponent, DobleInputComponent, NavTabsComponent, TabItemComponent, AlertErrorService, handleErrorsApi, ToastService, AlertConfirmationService, DropdownOption } from "ng-components-tsi";
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { TripleInputComponent } from "@shared/ui/forms/inputs/triple-input/triple-input.component";
import { RegisterRegistroComprasStore } from '@contabilidad/registro-compras/features/register-registro-compras/store/register-registro-compras.store';
import { RegisterRegistroComprasFacade } from '@contabilidad/registro-compras/features/register-registro-compras/facade/register-registro-compras.facade';
import { DecimalPipe, Location, NgTemplateOutlet } from '@angular/common';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { INCLUYE_DETRACCION, TDOCUMENTOS } from '@contabilidad/registro-compras/utils/constantes';
import { ClienteResponse } from '@archivos/cliente/mantenimiento/models/cliente-response.model';
import { DetraccionStore } from '@contabilidad/registro-compras/features/register-registro-compras/store/detraccion.store';
import { RecursosStore } from '@contabilidad/registro-compras/features/register-registro-compras/store/recursos.store';
import { DocumentoStore } from '@contabilidad/registro-compras/features/register-registro-compras/store/documento.store';
import { MAPBGSITUACIONES, MAPSITUACIONES } from '@shared/utils/general/constantes-contabilidad';
import { MANTENIMIENTO } from 'shared-tsi';
import { ContabilidadRegComprasStore } from '@contabilidad/registro-compras/features/register-registro-compras/store/contabilidad-reg-compras.store';
import { DocumentoOrigenStore } from '@contabilidad/registro-compras/features/register-registro-compras/store/documento-origen.store';
import { UiInfoRegComprasComponent } from "@contabilidad/registro-compras/ui/ui-info-reg-compras/ui-info-reg-compras.component";
import { UiReferenciaContableComponent } from "@contabilidad/shared/ui/ui-referencia-contable/ui-referencia-contable.component";
import { ReferenciaContableStore } from '@contabilidad/shared/store/referencia-contable.store';
import { Router } from '@angular/router';
import { pathEditCompras, pathListCompras } from '@contabilidad/registro-compras/utils/routes-constantes';
import { pathEditCajaChica } from '@contabilidad/caja-chica/utils/routes-constantes';
import { ReferenciaContableFacade } from '@contabilidad/shared/facade/referencia-contable.facade';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { MOTIVOS_GUIA } from '@shared/utils/general/constantes-logistica';
import { TabDetalleRegistroComprasComponent } from "../tab-detalle-registro-compras/tab-detalle-registro-compras.component";
import { IDENTIDADES } from '@archivos/shared/utils/constantes';
import { ConsoleFileComponent } from "@layout/ui/console-file/console-file.component";
import { STATUS_MODAL } from '@shared/utils/constantes-modal';

@Component({
  selector: 'app-register-registro-compras',
  imports: [ButtonComponent, DropdownMenuComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent, TripleInputComponent, DecimalPipe, NavTabsComponent, TabItemComponent, UiInfoRegComprasComponent, UiReferenciaContableComponent, NgTemplateOutlet, TabDetalleRegistroComprasComponent, ConsoleFileComponent],
  templateUrl: './register-registro-compras.component.html',
  styles: ``,
  animations: [fadeInOut],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [RegisterRegistroComprasStore, RecursosStore, DocumentoStore, DocumentoOrigenStore, ContabilidadRegComprasStore, RegisterRegistroComprasFacade, DetraccionStore, ReferenciaContableStore, ReferenciaContableFacade]
})
export default class RegisterRegistroComprasComponent {

  readonly store = inject(RegisterRegistroComprasStore)
  readonly facade = inject(RegisterRegistroComprasFacade)
  // readonly facade_contabilidad = inject(ContabilidadFacade)
  readonly facadeRefContable = inject(ReferenciaContableFacade)
  readonly alertError = inject(AlertErrorService)
  readonly toast = inject(ToastService)
  readonly alertConfirmation = inject(AlertConfirmationService)
  readonly location = inject(Location)
  readonly router = inject(Router)

  title = 'Contabilización de documentos de proveedor'
  wlabel = 120
  wlabel2 = signal<number>(window.innerWidth >= 992 ? 65 : this.wlabel)
  padding = 'pb-1'

  readonly context = input<string>()
  readonly numint = input<string>()
  readonly cajaID = input<string>(null)

  readonly codclir = input<string>(null) // Para referencia contable
  readonly codenv = input<number>(null) // Para referencia contable

  readonly cajaMode = computed(() => !!this.cajaID())
  readonly usecase = computed(() => this.numint() ? MANTENIMIENTO.UPDATE : MANTENIMIENTO.REGISTRO)

  readonly = input<boolean>(false)

  mapNameSituac = MAPSITUACIONES
  mapBgSituac = MAPBGSITUACIONES
  documentos = TIPO_DOCUMENTO
  tdocumes = TDOCUMENTOS
  identidades = IDENTIDADES

  activeTab = signal<number>(1)

  tabs = {
    'general': { title: 'Datos generales', active: 1 },
    'origen': { title: 'Documento origen', active: 2 },
    'detalle': { title: 'Detalle', active: 3 }
  }

  opcionesGuiaInterna(): DropdownOption[] {
    return [
      { text: 'Compra', icon: 'trazabilidad', action: () => this.openGuiaInterna(TIPO_DOCUMENTO.GUIA_INTERNA, MOTIVOS_GUIA.COMPRA) },
      { text: 'Importación', icon: 'trazabilidad', action: () => this.openGuiaInterna(TIPO_DOCUMENTO.GUIA_INTERNA, MOTIVOS_GUIA.IMPORTACION) },
      { text: 'Devolución', icon: 'trazabilidad', action: () => this.openGuiaInterna(TIPO_DOCUMENTO.GUIA_INTERNA, MOTIVOS_GUIA.DEVOLUCION) },
      { text: 'Servicios de producción', icon: 'trazabilidad', action: () => this.openGuiaInterna(TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION, MOTIVOS_GUIA.SERVICIOS_PRODUCCION) },
      { text: 'Servicios', icon: 'trazabilidad', action: () => this.openGuiaInterna(TIPO_DOCUMENTO.GUIA_INTERNA_SERVICIOS, MOTIVOS_GUIA.SERVICIOS) }
    ]
  }

  constructor() {
    effect(() => {
      if (this.facade.recursosStore.recursosFinalize()) {
        this.loadData(this.numint(), this.context())
      }
    })
  }

  async loadData(numint: string, context: string) {
    if (!!numint) {
      const result = await this.facade.loadData(numint)
      if (!result.ok) handleErrorsApi(result.error, this.alertError)
      return
    }
    this.facade.initRegistroCompras(context, this.codclir(), this.codenv())
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    const width = (event.target as Window).innerWidth;
    if (width <= 992) {
      this.wlabel2.set(this.wlabel)
      return
    }
    this.wlabel2.set(65)
  }

  loadCliente(c: ClienteResponse) {
    this.facade.loadCliente(c)
  }

  back() {
    const cajaID = this.cajaID();
    if (cajaID) {
      this.router.navigate([`${pathEditCajaChica(cajaID)}`])
      return
    }
    const numint = this.numint();
    if (numint) {
      this.router.navigateByUrl(pathListCompras)
      return
    }
    this.location.back()
  }

  goContabilizar(numint: string) {
    const extras = this.cajaMode() ? { queryParams: { cajaID: this.cajaID() } } : undefined
    this.router.navigate([`${pathEditCompras(numint, MANTENIMIENTO.CONTABILIZAR)}`], extras)
  }

  private actions = {
    [MANTENIMIENTO.REGISTRO]: 'registró',
    [MANTENIMIENTO.UPDATE]: 'modificó'
  }

  async save() {

    const valida = await this.facade.validar()
    if (!valida) return

    const re = await this.facade.save(this.usecase(), this.cajaID())

    if (!re.ok) {
      handleErrorsApi(re.error, this.alertError)
      return
    }
    const _numint = `${re.result.tipo}-${re.result.docume}`;
    this.toast.success('Éxito', `Se ${this.actions[this.usecase()]} correctamente ${this.facade.documentoStore.destdocum()} ${re.result.nserie ?? ''}-${re.result.numero ?? ''}`);
    const contabilizar = await this.alertConfirmation.mostrarModalConfirmacion({
      texto: `Registro de compras listo. 
        <b>¿Desea contabilizar?</b>`,
      showTextarea: false
    });
    if (contabilizar) {
      this.goContabilizar(_numint)
      return
    }
    this.back()
  }

  showDetraccion() {
    return INCLUYE_DETRACCION.includes(+this.store.sender().swafeccion)
  }

  blurChangeDocumento = () => {
    this.facade.blurChangeDocumento()
  }

  blurFechaEmision = () => {
    this.facade.blurFechaEmision()
  }

  blurDias = () => {
    this.facade.blurDias()
  }

  blurFechaVenci = () => {
    this.facade.blurFechaVenci()
  }

  blurNumero = () => {
    this.facade.blurNumero()
    this.validaExiste()
  }

  blurSerie = () => this.validaExiste()

  blurIgv = () => {
    this.facade.blurIgv()
  }

  changeMoneda = () => {
    this.facade.changeMoneda()
  }

  blurFechaEmisionOri = () => {
    this.facade.blurFemisiOri()
  }

  async validaExiste(manual: boolean = false) {
    const response = await this.facade.existeRegCompra(manual)
    if (response.ok) {
      this.toast.success('Exito', response.message)
      return
    }
    if (!response.message) return
    const safeMessage = typeof response.message === 'string' ? response.message : 'Ocurrió un error al validar el documento'
    this.alertError.mostrarModalError(safeMessage)
  }

  async validaExisteSire() {
    const response = await this.facade.existeRegCompraSire()
    if (response.ok) {
      this.toast.success('Exito', response.message)
      return
    }
    if (!response.message) return
    this.alertError.mostrarModalError(response.message)
  }

  async confirmUpdateMes() {
    const result = await this.alertConfirmation.mostrarModalConfirmacion({ showTextarea: false, texto: '¿Esta seguro de actualizar al <b>mes siguiente del periodo</b>?' })
    if (!result) return
    this.facade.updateMes()
  }

  async confirmHeredar(numint: number, title: string = 'Orden de compra') {
    const html = `Al heredar la ${title} <b>${numint}</b>, algunos datos ingresados en el documento podrían ser sobrescritos. 
    ¿Estas seguro de continuar?`
    return this.alertConfirmation.mostrarModalConfirmacion({ showTextarea: false, texto: html, focus: true })
  }

  async openCompra() {
    const modal = await this.facade.openOrdenCompra()
    if (!modal) return
    const result = await this.confirmHeredar(modal.numint)
    if (!result) return
    this.facade.loadOrdenCompra(modal.numint)
  }

  async openGuiaInterna(tipdoc: TIPO_DOCUMENTO, motivo: number) {
    const modal = await this.facade.openGuiaInterna(tipdoc, motivo)
    if (!modal) return
    const result = await this.confirmHeredar(modal.numint, 'Guía Interna')
    if (!result) return
    this.facade.loadGuiaInterna(modal.numint)
  }

  async loadFile(file: File | null) {
    if (!file) return
    const response = await this.facade.loadFile(file)
    if (response.status === STATUS_MODAL.ERROR) {
      this.alertError.mostrarModalError(response.message)
      return
    }
  }
}
