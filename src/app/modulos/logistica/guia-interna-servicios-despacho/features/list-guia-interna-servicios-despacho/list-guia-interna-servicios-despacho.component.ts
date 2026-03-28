import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { RecursosService } from '../../../../../shared/data-access/recursos.service';
import { DobleInputBuscarComponent } from '../../../../../shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { buttonPropertiesNuevoDoc, crearOpcionesDropdown } from '../../utils/button-properties';
import { GuiaInternaServiciosDespachoService } from '../../data-access/guia-interna-servicios-despacho.service';
import { GuiaInternaServiciosDespachoFiltro } from '../../models/guia-interna-servicios-despacho-filtro.model';
import { GuiaInternaServiciosDespachoResponse } from '../../models/guia-interna-servicios-despacho-response.model';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { ButtonComponent, DobleInputComponent, DropdownMenuComponent, DropdownOption, handleEmptyResult, handleReset, handleResource, handleSuccessResult, HeaderComponent, InputComponent, ListSituacionesComponent, ToastService } from 'ng-components-tsi';
import { dropdownAnimationV2, fadeInOut } from '../../../../../directivas/animaciones/fade-animation';
import { SharedComercialLogisticaService } from '../../../../../shared/data-access/comercial-logistica/shared-comercial-logistica.service';
import { SesionService, StorageService } from 'core-tsi';
import { keyLogistica } from '../../../shared/utils/constantes';
import { alertaConsultaReporte, applySwMobile, FORMULARIOS, ItemGenerico, procesaSituaciones } from 'shared-tsi';
import { validationConsultGuiaInterna } from '../../utils/validaciones';
import { datatableGuiaInternaServiciosDespacho } from '../../utils/datatable';
import { DataGuiaInternaServiciosDespachoComponent } from '../data-guia-interna-servicios-despacho/data-guia-interna-servicios-despacho.component';
import { DescargasLogisticaService } from '../../../shared/data-access/descargas-logistica.service';
import { titleLogistica, titleTableLogistica } from 'modulos/logistica/shared/helpers/obtener-titulo';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';

@Component({
  selector: 'app-list-guia-interna-servicios-despacho',
  imports: [HeaderComponent, ButtonComponent, DropdownMenuComponent, ListSituacionesComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent, DataGuiaInternaServiciosDespachoComponent],
  templateUrl: './list-guia-interna-servicios-despacho.component.html',
  animations: [dropdownAnimationV2, fadeInOut]
})

export class ListGuiaInternaServiciosDespachoComponent {

  private guiaInternaServiciosDespachoService = inject(GuiaInternaServiciosDespachoService)
  private sharedComercialLogisticaService = inject(SharedComercialLogisticaService)

  private readonly descargasLogisticaService = inject(DescargasLogisticaService)
  private readonly sesion = inject(SesionService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)
  private readonly router = inject(Router)

  type = input<keyLogistica>()

  title = computed(() => titleLogistica(this.type()))
  titleTabla = computed(() => titleTableLogistica(this.type()))
  alertaText = alertaConsultaReporte

  padding = 'pb-1'
  wlabel = 50

  indices = signal<number[]>([])
  situacionesArray = signal<any[]>([])

  rxTipDoc = handleResource(() => this.sharedComercialLogisticaService.findSituacionByTipDoc(this.getTipDoc()))

  id = signal<string | number>(-1)

  rxTipoMotivo = handleResource(() => this.recursos.getMotivosForService(this.getTipDoc(), this.id()), this.id)

  sucursalesList = this.sesion.getSucursales()
  motivosList: ItemGenerico[] = [
    { codigo: 'I', descri: 'Ingreso' },
    { codigo: 'S', descri: 'Salida' }
  ]

  sender = signal<GuiaInternaServiciosDespachoFiltro>({
    situac: '',
    fdesde: this.recursos.getFechaActual(),
    fhasta: this.recursos.getFechaActual(),
    codsuc: this.sesion.getSucursalSelected(),
    id: -1,
    codmot: -1,
    codven: -1,
    lugemi: -1,
    codcli: '',
    descli: '',
    limit: 100,
    offset: 0
  })

  disabledCliente = signal<boolean>(false)

  dataList = signal<GuiaInternaServiciosDespachoResponse[]>([])
  tableHeader = applySwMobile(this.sesion.getGrilla(FORMULARIOS.consulta_guiaInterna), datatableGuiaInternaServiciosDespacho)

  withFiltro = signal<boolean>(true)
  claseFiltro = computed(() => this.withFiltro() ? 'abierto' : 'cerrado')
  selectedRow = signal<string>('')
  altoContainer = computed(() => this.withFiltro() ? 450 : 245)
  haveData = computed(() => this.dataList().length > 0)
  page = signal<number>(1)

  buttonPropertiesNuevoDoc = buttonPropertiesNuevoDoc

  isGuiaInternaServicios = computed(() => this.type() == keyLogistica.GUIA_INTERNA_SERVICIOS)
  isGuiaDespacho = computed(() => this.type() == keyLogistica.GUIA_DESPACHO)

  getTipDoc(): number {
    if (this.isGuiaInternaServicios()) {
      return TIPO_DOCUMENTO.GUIA_INTERNA_SERVICIOS
    } else if (this.isGuiaDespacho()) {
      return TIPO_DOCUMENTO.GUIA_DESPACHO
    } else {
      return TIPO_DOCUMENTO.GUIA_INTERNA
    }
  }

  optionsDropdown(): DropdownOption[] {
    const isDespacho = this.isGuiaDespacho()
    return crearOpcionesDropdown(
      isDespacho,
      () => this.goRegister(isDespacho ? ['logistica', 'guia-despacho', 'nuevo'] : ['logistica', 'guia-interna', 'nuevo']),
      () => this.goRegister(isDespacho ? ['logistica', 'guia-despacho-op', 'nuevo'] : ['logistica', 'guia-interna-oc', 'nuevo']),
      !isDespacho ? () => this.goRegister(['logistica', 'guia-interna-ingreso-canje', 'nuevo']) : null,
      !isDespacho ? () => this.goRegister(['logistica', 'guia-interna-devolucion', 'nuevo']) : null
    )
  }

  processData(tipDocData: any[]) { this.indices.set(procesaSituaciones(tipDocData, this.situacionesArray())) }

  constructor() {
    effect(() => {
      const tipDocData = this.rxTipDoc.value()
      if (tipDocData && tipDocData.length > 0) this.processData(tipDocData)
    })
    effect(() => {
      const motivoData = this.rxTipoMotivo.value()
      if (motivoData) this.sender.update((data) => ({ ...data, codmot: -1 }))
    })
  }

  validations() {
    this.sender.update((data) => ({ ...data, id: this.id() }))
    if (this.sender().id == -1) this.sender.update((data) => ({ ...data, codmot: -1 }))
    return validationConsultGuiaInterna(this.toast, this.sender(), {
      sucursalesList: this.sucursalesList,
      motivosList: this.motivosList,
      rxTipoMotivo: this.rxTipoMotivo.value()
    })
  }

  findAll(reset?: boolean, reload: boolean = false) {
    if (!this.validations()) return
    handleReset(reset, this.page, this.sender)
    let serviceCall: Observable<GuiaInternaServiciosDespachoResponse[]>
    if (this.isGuiaInternaServicios()) {
      serviceCall = this.guiaInternaServiciosDespachoService.findAllGuiaInternaServicios(this.sender())
    } else if (this.isGuiaDespacho()) {
      serviceCall = this.guiaInternaServiciosDespachoService.findAllGuiaDespacho(this.sender())
    } else {
      serviceCall = this.guiaInternaServiciosDespachoService.findAllGuiaInterna(this.sender())
    }
    serviceCall.subscribe({
      next: (res) => { handleSuccessResult(this.dataList, this.withFiltro, res, reload, this.tableHeader) },
      error: () => { handleEmptyResult(this.dataList, this.withFiltro, this.toast) }
    })
  }

  downloadExcel() {
    if (!this.validations()) return
    if (this.isGuiaInternaServicios()) {
      this.descargasLogisticaService.downloadGuiaInternaServiciosExcel(this.sender(), 'Reporte guía interna por servicios.xlsx')
    } else if (this.isGuiaDespacho()) {
      this.descargasLogisticaService.downloadGuiaInternaDespachoExcel(this.sender(), 'Reporte guía interna despacho.xlsx')
    } else {
      this.descargasLogisticaService.downloadGuiaInternaDespachoExcel(this.sender(), 'Reporte guía interna.xlsx')
    }
  }

  goRegister(route?: string[]) {
    const construir = { filtros: this.sender(), id: this.type(), type: 'new' }
    StorageService.setFiltro(construir)
    this.router.navigate(route ?? ['logistica', 'guia-interna-servicios', 'nuevo'])
  }
}