import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, effect, inject, linkedSignal, signal } from '@angular/core';
import { AlertConfirmationService, AlertErrorService, ButtonComponent, CheckBoxComponent, configModal, DobleInputComponent, handleErrorsApi, handleModal, handleResource, handleSuccessApi, InputComponent, MdGenericoComponent, NavTabsComponent, TabItemComponent, ToastService, validaLista } from 'ng-components-tsi';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { MdDocumentosAdjuntosComponent } from '@shared/modals/general/features/md-documentos-adjuntos/md-documentos-adjuntos.component';
import { RecursosService } from '@shared/data-access/recursos.service';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { MANTENIMIENTO } from 'shared-tsi';
import { ArticuloService } from '../../data-access/articulo.service';
import { ArticuloDetalleService } from '../../data-access/articulo-detalle.service';
import { ArticuloRecursosResponse } from '../../models/articulo-recursos-response.model';
import { TabArticuloTableComponent } from '../../ui/tab-articulo-table/tab-articulo-table.component';
import { TabArticuloImagenComponent } from '../../ui/tab-articulo-imagen/tab-articulo-imagen.component';
import { TabArticuloDetraccionGlosaComponent } from '../../ui/tab-articulo-detraccion-glosa/tab-articulo-detraccion-glosa.component';
import { Articulo } from '../../models/articulo.model';
import { DETALLE_ARTICULO } from '../../utils/constantes';
import { FORM_INFO_MANTENIMIENTO_ARTICULO } from '../../utils/configuracion';
import { validateArticulo } from '../../utils/validacion-form';
import { tabsValidos } from '../../utils/accesos';
import { TEXTOS } from '@shared/utils/general/textos';

@Component({
  selector: 'app-md-register-articulo',
  imports: [MdGenericoComponent, ButtonComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent, CheckBoxComponent, NgTemplateOutlet, NavTabsComponent, TabItemComponent, TabArticuloTableComponent, TabArticuloImagenComponent, TabArticuloDetraccionGlosaComponent, MdDocumentosAdjuntosComponent],
  templateUrl: './md-register-articulo.component.html',
  animations: [fadeInOut]
})

export class MdRegisterArticuloComponent {

  private articuloService = inject(ArticuloService)
  private articuloDetalleService = inject(ArticuloDetalleService)

  private readonly activeModal = inject(NgbActiveModal)
  private readonly modalService = inject(NgbModal)
  private readonly sesion = inject(SesionService)
  private readonly recursos = inject(RecursosService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  isUpdate = computed(() => this.codart() ? true : false)
  accesosList = this.sesion.getAccesos().filter((acc: any) => acc.codmod == 0 && acc.codacc?.toString().startsWith('103'))

  titleComputed = computed(() => this.isUpdate() ? `Modificar artículo "Inventario : ${this.sender().tipinv ?? ''}  |  ${this.sender().codart ?? ''}-${this.sender().descri ?? ''}"` : 'Nuevo artículo')

  textAlertaRegister = 'El código solo permite caracteres alfanuméricos, guion (-), punto (.) y slash (/).'
  textAlertaUpdate = 'Usa el botón Guardar para registrar o editar la información.'

  padding = 'pb-2'
  wlabel = 200

  codart = signal<string>('')
  tipinv = signal<number>(null)

  rxArticulo = handleResource(() => this.articuloService.findArticuloByCodigo(this.tipinv(), this.codart()), this.codart)

  rxRecursos = handleResource(() => this.articuloDetalleService.findAllRecursos())
  recursosObj = computed(() => this.rxRecursos.value() ?? {} as ArticuloRecursosResponse)

  inventariosList = computed(() => this.recursosObj()?.inventarios ?? [])
  unidadesList = computed(() => this.recursosObj()?.unidades ?? [])
  controlStockList = computed(() => this.recursosObj()?.controlStocks ?? [])

  rxListaPrecio = handleResource(() => this.articuloDetalleService.findListaPrecios(this.tipinv(), this.codart()))
  lstListaPrecio = computed(() => this.rxListaPrecio.value() ?? [])

  rxDetraccion = handleResource(() => this.articuloDetalleService.findFactorByTipo(64))
  lstDetraccion = computed(() => this.rxDetraccion.value() ?? [])

  rxOperacion = handleResource(() => this.articuloDetalleService.findFactorByTipo(300))
  lstOperacion = computed(() => this.rxOperacion.value() ?? [])

  rxBienServicio = handleResource(() => this.articuloDetalleService.findFactorByTipo(301))
  lstBienServicio = computed(() => this.rxBienServicio.value() ?? [])

  sender = signal<Articulo>({
    fmatri: this.recursos.getFechaActual(),
    tipinv: null,
    faccon: Number(1).toFixed(4),
    consto: 1,
    detraccion: {
      tasdet: null,
      tipope: null,
      tipbys: null
    }
  })

  dataTab = linkedSignal(() => this.handleTab(this.isUpdate()))
  activeTab = signal<number>(1)

  keysDetalleArticulo = DETALLE_ARTICULO

  inputs = FORM_INFO_MANTENIMIENTO_ARTICULO

  handleTab(update: boolean) {
    if (update) {
      return tabsValidos(this.accesosList, MANTENIMIENTO.UPDATE)
    } else {
      return tabsValidos(this.accesosList, MANTENIMIENTO.REGISTRO)
    }
  }

  constructor() {
    effect(() => {
      if (!this.isUpdate() && this.tipinv()) {
        this.sender.update(data => ({ ...data, tipinv: this.tipinv() }))
      }
    })
    effect(() => {
      const articulo = this.rxArticulo.value()
      if (articulo) {
        this.processData(articulo)
      }
    })
  }

  processData(data: Articulo) {
    const senderData = {
      ...data,
      disabledProveedor: !!data.codprv,
      faccon: Number(data.faccon).toFixed(4),
      agrupaBool: data.agrupa == 'S',
      conespBool: data.conesp == 1,
      detraccion: data?.detraccion ?? {
        tasdet: null,
        tipope: null,
        tipbys: null
      }
    }
    this.sender.set(senderData)
  }

  save(close?: boolean) {
    const validate = validateArticulo(this.sender(), this.inputs, this.toast)
    if (!validate) return

    if (!this.isUpdate()) {
      this.processDefect()
    } else {
      this.sender.update(data => ({ ...data, agrupa: data.agrupaBool ? 'S' : 'N', conesp: data.conespBool ? 1 : 0 }))
    }
    const { ...dataToSave } = this.sender()
    const fetchApi = this.isUpdate() ? this.articuloService.update(dataToSave) : this.articuloService.save(this.sender())
    const message = this.isUpdate() ? 'modificó' : 'registró'
    fetchApi.subscribe({
      next: () => {
        this.toast.success('Éxito', `Se ${message} correctamente el artículo.`)
        const result = { accion: this.isUpdate() ? 2 : 1, tipinv: this.sender().tipinv, codart: this.sender().codart }
        close ? this.activeModal.close(result) : this.rxArticulo.reload()
      },
      error: (err) => { handleErrorsApi(err, this.alertErrorService) }
    })
  }

  processDefect() {
    this.sender().codmar = 0
    this.sender().codubi = 0
    this.sender().codprc = 0
    this.sender().codmod = 0
    this.sender().codobs = 0
    this.sender().codlin = 0
    this.sender().tusoesp = 0
    this.sender().tusoing = 0
    this.sender().diacmm = 0
    this.sender().codope = 0
  }

  generateCode() {
    this.articuloDetalleService.generateCode(this.sender().tipinv).subscribe({
      next: (res) => { this.sender().codart = res },
      error: (err) => { handleErrorsApi(err, this.alertErrorService) }
    })
  }

  async generateCodeFromPattern() {
    if (!this.sender().tipinv) {
      this.toast.warning('Advertencia', 'Seleccione un tipo de inventario.')
      return
    }
    const { MdGenerarCodigoComponent } = await import('../md-generar-codigo/md-generar-codigo.component')
    const _modalRef = this.modalService.open(MdGenerarCodigoComponent, configModal('lg'))
    _modalRef.componentInstance.tipinv.set(this.sender().tipinv)
    _modalRef.componentInstance.inventariosList.set(this.inventariosList())
    handleModal(_modalRef, (result: any) => this.sender.update(data => ({ ...data, codart: result })))
  }

  async delete() {
    const { tipinv, codart, descri } = this.sender()
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de eliminar el artículo
              <b>${codart} - ${descri}</b>?`,
      showTextarea: false
    })
    if (motivo) {
      this.articuloService.delete(tipinv, codart).subscribe({
        next: () => { handleSuccessApi(this.toast, () => this.onCancelar(true), `Se eliminó correctamente el artículo ${codart} - ${descri}.`) },
        error: (err) => { handleErrorsApi(err, this.alertErrorService) }
      })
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
