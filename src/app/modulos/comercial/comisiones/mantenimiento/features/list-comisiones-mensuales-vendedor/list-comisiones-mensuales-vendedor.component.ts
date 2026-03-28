import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { ButtonComponent, configModal, DobleInputComponent, FormateadorService, handleEmptyResult, handleResource, handleSuccessResult, HeaderComponent, InputComponent, ListSituacionesComponent, ToastService } from 'ng-components-tsi';
import { DataComisionesMensualesVendedorComponent } from '../data-comisiones-mensuales-vendedor/data-comisiones-mensuales-vendedor.component';
import { dropdownAnimationV2 } from '../../../../../../directivas/animaciones/fade-animation';
import { ComisionesMensualesVendedorService } from '../../data-access/comisiones-mensuales-vendedor.service';
import { SharedComercialLogisticaService } from '../../../../../../shared/data-access/comercial-logistica/shared-comercial-logistica.service';
import { RecursosService } from '../../../../../../shared/data-access/recursos.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { ComisionesMensualesVendedorFiltro } from '../../models/comisiones-mensuales-vendedor-filtro.model';
import { ComisionesMensualesVendedorResponse } from '../../models/comisiones-mensuales-vendedor-response.model';
import { procesaSituaciones } from 'shared-tsi';
import { MdBuscarComisionesComponent } from '../../../comisiones-shared/features/md-buscar-comisiones/md-buscar-comisiones.component';
import { keyComercial } from '../../../../shared/utils/constantes';
import { titleComercial } from '../../../../shared/helpers/obtener-titulo';
import { datatableComisionesMensualesPorVendedor } from '../../utils/datatable';
import { validationConsultComisionesMensualesVendedor } from '../../utils/validaciones';

@Component({
  selector: 'app-list-comisiones-mensuales-vendedor',
  imports: [HeaderComponent, ButtonComponent, ListSituacionesComponent, InputComponent, DobleInputComponent, DataComisionesMensualesVendedorComponent],
  templateUrl: './list-comisiones-mensuales-vendedor.component.html',
  styleUrl: './list-comisiones-mensuales-vendedor.component.scss',
  animations: [dropdownAnimationV2]
})

export class ListComisionesMensualesVendedorComponent {

  private comisionesMensualesVendedorService = inject(ComisionesMensualesVendedorService)
  private sharedComercialLogisticaService = inject(SharedComercialLogisticaService)

  private readonly formateadorService = inject(FormateadorService)
  private readonly modalService = inject(NgbModal)
  private readonly sesion = inject(SesionService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)

  type = input<keyComercial>()

  title = computed(() => titleComercial(this.type()))

  padding = 'pb-1'
  wlabel = 50

  indices = signal<number[]>([])
  situacionesArray = signal<any[]>([])

  rxTipDoc = handleResource(() => this.sharedComercialLogisticaService.findSituacionByTipDoc(1, 'C,F'))

  rxTipoDocumento = handleResource(() => this.recursos.getTipoDocumentoForService('1,3,7,8', ''))
  lstTipoDocumento = computed(() => this.rxTipoDocumento.value() ?? [])

  sucursalesList = this.sesion.getSucursales()
  lugarEmisionesList = this.sesion.getlEmisiones()
  vendedoresList = this.sesion.getVendedores()
  motivosList = computed(() => this.sesion.getMotivos(this.tipdoc()))

  tipdoc = signal<number>(-1)
  sender = signal<ComisionesMensualesVendedorFiltro>({
    situac: '',
    fdesde: null,
    fhasta: null,
    codsuc: this.sesion.getSucursalSelected(),
    lugemi: -1,
    codven: -1,
    tipdoc: -1,
    codmot: -1,
    limit: 100,
    offset: 0
  })

  disabledCliente = signal<boolean>(false)
  estado = signal<string>('')

  dataList = signal<ComisionesMensualesVendedorResponse[]>([])
  tableHeader = datatableComisionesMensualesPorVendedor

  withFiltro = signal<boolean>(true)
  claseFiltro = computed(() => this.withFiltro() ? 'abierto' : 'cerrado')
  altoContainer = computed(() => this.withFiltro() ? 501 : 226)
  topList = computed(() => this.withFiltro() ? 'mt-4' : '')
  haveData = computed(() => this.dataList().length > 0)

  processData(tipDocData: any[]) {
    this.indices.set(procesaSituaciones(tipDocData, this.situacionesArray()))
  }

  constructor() {
    effect(() => {
      const tipDocData = this.rxTipDoc.value()
      if (tipDocData && tipDocData.length > 0) {
        this.processData(tipDocData)
      }
    })
    effect(() => {
      this.tipdoc()
      this.sender.update((data) => ({ ...data, codmot: -1 }))
    })
  }

  validations() {
    this.sender.update(data => ({ ...data, tipdoc: this.tipdoc() }))
    return validationConsultComisionesMensualesVendedor(this.toast, this.sender(), {
      sucursalesList: this.sucursalesList,
      lugarEmisionesList: this.lugarEmisionesList,
      vendedoresList: this.vendedoresList,
      lstTipoDocumento: this.lstTipoDocumento(),
      motivosList: this.motivosList()
    })
  }

  findAll(reload: boolean = false) {
    if (!this.validations()) return
    this.comisionesMensualesVendedorService.findAll(this.sender()).subscribe({
      next: (res) => handleSuccessResult(this.dataList, this.withFiltro, res, reload, this.tableHeader, this.formateadorService),
      error: () => handleEmptyResult(this.dataList, this.withFiltro, this.toast)
    })
  }

  openBusquedaComisiones() {
    const _modal = this.modalService.open(MdBuscarComisionesComponent, configModal('md'))
    _modal.result.then((result) => {
      this.estado.set(result.situac == 'S' ? 'Activo' : 'Inactivo')
      this.sender.update(data => ({ ...data, fdesde: result.finicio, fhasta: result.ffin }))
    }).catch(() => { })
  }
}