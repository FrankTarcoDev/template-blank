import { Component, computed, inject, input, signal } from '@angular/core';
import { dropdownAnimationV2, fadeInOut } from '../../../../../../directivas/animaciones/fade-animation';
import { AlertConfirmationService, ButtonComponent, CheckBoxComponent, DobleInputComponent, DropdownMenuComponent, DropdownOption, FormateadorService, handleEmptyResult, handleSuccessResult, InputComponent, ListOptionComponent, MdGenericoComponent, TableAdvanceComponent, ToastService } from 'ng-components-tsi';
import { DobleInputBuscarComponent } from '../../../../../../shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { DocumentosPendientesService } from '../../data-access/documentos-pendientes.service';
import { SesionService } from 'core-tsi';
import { RecursosService } from '../../../../../../shared/data-access/recursos.service';
import { ImpresionesComercialService } from '../../../../../comercial/shared/data-access/impresiones-comercial.service';
import { documentosEstadoCuenta, FACTORES, validaArray } from 'shared-tsi';
import { DocumentosPendientesResponse } from '../../models/documentos-pendientes-response';
import { DocumentosPendientesFiltro } from '../../models/documentos-pendientes-filtro';
import { calcularSaldosDocumentosPendientes } from '../../utils/funciones';
import { DocumentoCobranzaService } from '../../../../../configuracion/documento-cobranza/data-access/documento-cobranza.service';
import { LibroContableService } from '../../../../../contabilidad/configuracion/libros-contables/data-access/libro-contable.service';
import { DocumentoCobranza } from '../../../../../configuracion/documento-cobranza/models/documento-cobranza';
import { DescargasCxcService } from '../../../../planilla-shared/data-access/descargas-cxc.service';
import { ImpresionesCxcService } from '../../../../planilla-shared/data-access/impresiones-cxc.service';
import { ModalsCxcService } from '../../../../planilla-shared/data-access/modals-cxc.service';
import { datatableDocumentosPendientes } from '../../utils/datatable';
import { DocumentosCanceladosFunciones, DocumentosPendientesFunciones, EstadoCuentaPDFFunciones, opcionesDocumentosCancelados, opcionesDocumentosPendientes, opcionesEstadoCuentaPDF } from '../../helper/crear-opciones-menu-list';
import { buttonPropertiesDocumentosCanceladosPDF, buttonPropertiesEstadoCuentaPDF } from '../../utils/button-properties';

@Component({
  selector: 'app-md-documentos-pendientes',
  imports: [MdGenericoComponent, ButtonComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent,
    TableAdvanceComponent, DropdownMenuComponent, CheckBoxComponent, ListOptionComponent],
  templateUrl: './md-documentos-pendientes.component.html',
  animations: [dropdownAnimationV2, fadeInOut]
})

export class MdDocumentosPendientesComponent {

  private documentosPendientesService = inject(DocumentosPendientesService)
  private documentoCobranzaService = inject(DocumentoCobranzaService)
  private librosContablesService = inject(LibroContableService)

  private sesionService = inject(SesionService)
  private alertConfirmationService = inject(AlertConfirmationService)

  private recursosService = inject(RecursosService)
  private impresionesCxcService = inject(ImpresionesCxcService)
  private impresionesComercialService = inject(ImpresionesComercialService)

  private readonly formateadorService = inject(FormateadorService)
  private readonly toast = inject(ToastService)
  private readonly descargasCuentasCobrarService = inject(DescargasCxcService)
  private readonly modalCxcService = inject(ModalsCxcService)

  title = 'Documentos pendientes'
  padding = 'pb-2'
  wlabel = 50

  documentosList = signal<any[]>([])
  soloPendientesList = documentosEstadoCuenta
  documentosStringList: string = ''
  librosStringList: string = ''

  isModal = input<boolean>(true)
  dataList = signal<DocumentosPendientesResponse[]>([])
  tableHeader = datatableDocumentosPendientes

  haveData = computed(() => this.dataList().length > 0)

  withFiltro = signal(true)
  claseFiltro = computed(() => this.withFiltro() ? 'abierto' : 'cerrado')
  altoContainer = computed(() => this.handleSize(this.withFiltro(), this.isModal()))

  dataRequest = signal<DocumentosPendientesFiltro>({
    tipdoc: -1,
    docume: '',
    chksaldoBoolean: true,
    chksaldo: '',
    fdesde: '',
    fhasta: '',
    femiTodos: true,
    vdesde: '',
    vhasta: '',
    fvenTodos: true,
    codcli: '',
    descli: '',
    limit: 100,
    offset: 0
  })
  disabledCliente = signal<boolean>(false)

  buttonPropertiesEstadoCuentaPDF = buttonPropertiesEstadoCuentaPDF
  buttonPropertiesDocumentosCanceladosPDF = buttonPropertiesDocumentosCanceladosPDF
  saldos = computed(() => calcularSaldosDocumentosPendientes(this.dataList()))
  factorImpresion: boolean = false


  handleSize(withFiltro: boolean, isModal: boolean) {
    if (!isModal) return withFiltro ? 514 : 288
    return withFiltro ? 680 : 410
  }

  opcionesDropdownEstadoCuentaPDF(): DropdownOption[] {
    const funciones: EstadoCuentaPDFFunciones = {
      garantia: () => this.openModalImprimirEECC(),
      representanteLegal: () => this.openModalImprimirEECC()
    }
    return opcionesEstadoCuentaPDF(funciones)
  }

  opcionesDropdownDocumentosCanceladosPDF(): DropdownOption[] {
    const funciones: DocumentosCanceladosFunciones = {
      documento: () => this.imprimirDocumentosCanceladosPDF(0),
      cancelacion: () => this.imprimirDocumentosCanceladosPDF(1),
      vendedor: () => this.imprimirDocumentosCanceladosPDF(2)
    }
    return opcionesDocumentosCancelados(funciones)
  }

  opcionesDropdownTable(row: any): DropdownOption[] {

    const funciones: DocumentosPendientesFunciones = {
      imprimir: (r) => this.imprimirPDF(r),
      trazabilidad: (r) => this.detalleCxcCliente(r),
      cobranza: (r) => this.gestionCobranza(r),
      seguimiento: (r) => this.historialSeguimiento(r)
    }

    return opcionesDocumentosPendientes(row, funciones)
  }

  atras() {
    this.dataList.set([])
  }

  ngOnInit() {
    this.factorImpresion = this.sesionService.getFactorByKey(FACTORES.preguntaPorImpresionAgrupadaEnComercial.key)
    this.obtenerDocumentos()
    this.obtenerLibrosContables()
  }

  obtenerDocumentos() {
    this.documentoCobranzaService.findAll().subscribe({
      next: (res) => this.handleResultCobranza(res),
      error: () => this.handleResultCobranza()
    })
  }

  handleResultCobranza(dataList?: DocumentoCobranza[]) {
    if (validaArray(dataList)) {
      this.documentosList.set(dataList)
      this.documentosStringList = dataList.map((item) => item.tipdoc).join(',')
      return
    }
    this.documentosList.set([])
    this.documentosStringList = ''
  }

  obtenerLibrosContables() {
    this.librosContablesService.findOfCuentasCobrar().subscribe({
      next: (res) => this.librosStringList = res.map((item) => item.codlib).join(','),
      error: () => this.librosStringList = ''
    })
  }

  buscar(reload: boolean = false) {
    this.dataRequest.update((data) => ({
      ...data,
      chksaldo: this.dataRequest().chksaldoBoolean ? 'S' : 'N',
      docume: data.serie && data.numero ? `${data.serie.trim()} ${data.numero.trim()}` : data.docume
    }))

    this.documentosPendientesService.getAll(this.dataRequest()).subscribe({
      next: (res) => { handleSuccessResult(this.dataList, this.withFiltro, res, reload, this.tableHeader, this.formateadorService) },
      error: () => {
        handleEmptyResult(this.dataList, this.withFiltro, this.toast)
        const { serie, numero } = this.dataRequest()
        if (serie && numero) {
          this.dataRequest.update((data) => ({
            ...data,
            docume: ''
          }))
        }
      }
    })
  }

  onToggleFechaFiltro(field: 'femiTodos' | 'fvenTodos', checked: boolean) {
    this.dataRequest.set({
      ...this.dataRequest(),
      [field]: checked
    })
    this.onToggleTodos(field)
  }

  onToggleTodos(field: 'femiTodos' | 'fvenTodos') {
    const fechaActual = this.recursosService.getFechaActual()
    const desdeKey = field === 'femiTodos' ? 'fdesde' : 'vdesde'
    const hastaKey = field === 'femiTodos' ? 'fhasta' : 'vhasta'

    if (this.dataRequest()[field]) {
      this.dataRequest.set({
        ...this.dataRequest(),
        [desdeKey]: '',
        [hastaKey]: ''
      })
    } else {
      this.dataRequest.set({
        ...this.dataRequest(),
        [desdeKey]: fechaActual,
        [hastaKey]: fechaActual
      })
    }
  }

  descargarExcel() {
    this.descargasCuentasCobrarService.downloadDocumentosPendientesExcel(this.dataRequest(), 'Reporte de documentos pendientes.xlsx')
  }

  imprimirDocumentosCanceladosPDF(orderby: number) {
    const fechaActual = this.recursosService.getFechaActual()
    this.impresionesCxcService.printDocumentosCanceladosPDF(this.dataRequest().codcli, '2000-01-01', fechaActual, this.documentosStringList, this.librosStringList, orderby)
  }

  async imprimirPDF(row: DocumentosPendientesResponse) {
    const { tipdoc } = row
    const tipdocsValidos = [1, 3, 7, 8]
    if (!tipdocsValidos.includes(tipdoc)) {
      this.toast.warning('Advertencia', 'Impresión de documento no disponible.')
      return
    }
    if (!this.factorImpresion) {
      this.impresionesComercialService.printPorTipoDocumentoPDF(row, false)
      return
    }

    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Desea imprimir formato agrupado?`,
      showTextarea: false,
      confirmar: 'Normal',
      cancelar: 'Agrupado'
    })
    this.impresionesComercialService.printPorTipoDocumentoPDF(row, !motivo)
  }

  detalleCxcCliente(row: DocumentosPendientesResponse) {
    this.modalCxcService.openDetalleClienteCxc(row.codcli, this.dataRequest().chksaldoBoolean, true, null, row.numint)
  }

  gestionCobranza(row: DocumentosPendientesResponse) {
    this.modalCxcService.openGestionCobranza(row, () => this.buscar())
  }

  historialSeguimiento(row: DocumentosPendientesResponse) {
    this.modalCxcService.openHistorialSeguimiento(row.numint)
  }
  openModalImprimirEECC () {
    this.modalCxcService.openModalImprimirEECC((result)=>{
        const dataSender = {
          codcli: this.dataRequest().codcli,
          garantia: result.garantia ? 1 : 2,
          letrastercero: result.garantia? 1 : 2,
          incdocdes: this.dataRequest().chksaldoBoolean ? 'S' : 'N',
          solpen: 'S',
          ubicacion: '1'
        }
        this.impresionesCxcService.printPendientesGarantiaV2PDF(dataSender);
    })
  }
}
