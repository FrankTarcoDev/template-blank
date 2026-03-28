import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { documentosEstadoCuenta } from 'shared-tsi';
import { datatableClienteDetalleCxC, datatableResumenCxC } from '@estado-cuenta-cxc/utils/datatable';
import { DropdownOption, MdGenericoComponent, ButtonComponent, InputComponent, DobleInputComponent, CheckBoxComponent, NavTabsComponent, TabItemComponent, TableAdvanceComponent, DropdownMenuComponent, AlertErrorService, handleErrorsApi, handleEmptyResult, ToastService, FormateadorService, ListOptionComponent } from 'ng-components-tsi';
import { UbicacionesService } from '@contabilidad/configuracion/ubicaciones/data-access/ubicaciones.service';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { DecimalPipe } from '@angular/common';
import { EstadoCuentaClienteService } from '@estado-cuenta-cxc/data-access/estado-cuenta-cliente.service';
import { dropdownAnimationV2 } from '@directive/animaciones/fade-animation';
import { ClienteManagerService } from '@archivos/cliente-proveedor-shared/data-access/cliente-manager.service';
import { ClienteCredito } from '@cliente/mantenimiento/models/cliente-cxc.model';
import { DocumentosAdjuntosActionService } from '@shared/data-access/documentos-adjuntos-action.service';
import { ImpresionesComercialService } from '@comercial/shared/data-access/impresiones-comercial.service';
import { ModalsCxcService } from '@cuentas-cobrar/planilla-shared/data-access/modals-cxc.service';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { ImpresionesCxcService } from '@cuentas-cobrar/planilla-shared/data-access/impresiones-cxc.service';
import { LibroContableService } from '@contabilidad/configuracion/libros-contables/data-access/libro-contable.service';
import { RecursosService } from '@shared/data-access/recursos.service';
import { DescargasCxcService } from '@cuentas-cobrar/planilla-shared/data-access/descargas-cxc.service';
import { buttonPropertiesDocumentosCanceladosPDF, buttonPropertiesEstadoCuentaPDF } from '@cuentas-cobrar/consultas/documentos/utils/button-properties';
import { DocumentoCobranzaService } from '@configuracion/documento-cobranza/data-access/documento-cobranza.service';

@Component({
  selector: 'app-md-estado-cuenta-cliente',
  imports: [MdGenericoComponent, ButtonComponent, DobleInputBuscarComponent, InputComponent, DobleInputComponent, CheckBoxComponent, NavTabsComponent, TabItemComponent, TableAdvanceComponent, DecimalPipe, DropdownMenuComponent, ListOptionComponent],
  templateUrl: './md-estado-cuenta-cliente.component.html',
  animations: [dropdownAnimationV2]
})

export class MdEstadoCuentaClienteComponent {

  private ubicacionService = inject(UbicacionesService)
  private readonly estadoCuentaService = inject(EstadoCuentaClienteService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)
  private readonly clienteManager = inject(ClienteManagerService)
  private readonly formateadorService = inject(FormateadorService)
  private readonly adjuntosActionsService = inject(DocumentosAdjuntosActionService)
  private readonly modalCxcService = inject(ModalsCxcService)
  private modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private impresionesComercialService = inject(ImpresionesComercialService)
  private readonly impresionesCxcService = inject(ImpresionesCxcService)
  private readonly documentoCobranzaService = inject(DocumentoCobranzaService)
  private readonly libroContableService = inject(LibroContableService)
  private readonly recursos = inject(RecursosService)
  private readonly descargasCxcService = inject(DescargasCxcService)


  title = 'Consulta estado de cuenta por cobrar'
  wLabelCol2 = 130;
  padding = 'pt-1'
  soloPendientesList = documentosEstadoCuenta

  rxUbicaciones = rxResource({ loader: () => this.ubicacionService.findAll() })
  ubicacionesList = computed(() => this.rxUbicaciones.value() ?? [])

  rxDocumentosCobranza = rxResource({ loader: () => this.documentoCobranzaService.findAll() })
  documentosCobranzaList = computed(() => this.rxDocumentosCobranza.value()?.map(doc => doc.tipdoc)?.toString() ?? null)
  
  rxLibrosCuentasCobrar = rxResource({ loader: () => this.libroContableService.findOfCuentasCobrar() })
  librosCuentasCobrarList = computed(() => this.rxLibrosCuentasCobrar.value()?.map(libro => libro.codlib)?.toString() ?? null)

  isModal = input<boolean>(true)

  codcli: string
  descli: string
  disabledCli = signal<boolean>(false)
  solopendientes: boolean = true
  incdocdes: boolean = true
  ubicacion = signal<number>(1)
  clienteCredito: ClienteCredito = {} as ClienteCredito
  disparador = signal<boolean>(false)

  nombreUbicacionReactivo = computed(() => this.getUbicacion(this.ubicacion()))

  dataList = signal<any[]>([])
  resumen = signal<any[]>([])
  haveData = computed(() => this.dataList().length > 0)

  withFiltro = signal(true)
  claseFiltro = computed(() => this.withFiltro() ? 'abierto' : 'cerrado')
  altoContainer = computed(() => this.handleSize(this.withFiltro(), this.isModal()))

  tableHeaderDetalle = datatableClienteDetalleCxC
  tableHeaderResumen = datatableResumenCxC

  activeTab = signal<number>(1)
  dataTab = signal<any>({
    general: { title: 'Datos generales', active: 1 },
    resumen: { title: 'Resumen', active: 2 }
  })

  buttonPropertiesEstadoCuentaPDF = buttonPropertiesEstadoCuentaPDF
  buttonPropertiesDocCanceladosPDF = buttonPropertiesDocumentosCanceladosPDF

  opcionesDropdownEstadoCuenta(): DropdownOption[] {
    return [
      {
        icon: 'trazabilidad',
        text: 'Pendientes con garantía',
        action: () => this.openModalImprimirEECC('garantia')
      },
      {
        icon: 'trazabilidad',
        text: 'Pendientes con representante legal',
        action: () => this.openModalImprimirEECC('representante')
      }
    ]
  }
  opcionesDropdownDocsCancelados(): DropdownOption[] {
    return [
      {
        icon: 'trazabilidad',
        text: 'Por tipo de documento',
        action: () => this.imprimirDocumentosCancelados(0)
      },
      {
        icon: 'trazabilidad',
        text: 'Por tipo de cancelación',
        action: () => this.imprimirDocumentosCancelados(1)
      },
      {
        icon: 'trazabilidad',
        text: 'Por vendedor',
        action: () => this.imprimirDocumentosCancelados(2)
      }
    ]
  }

  constructor() {
    effect(() => {
      if (this.disabledCli()) {
        this.getClienteCredito()
      } else {
        this.clienteCredito = {}
        this.dataList.set([])
      }
    })

    effect(() => {
      if (this.disparador()) {
        this.getCxcByCliente()
      }
    })
  }

  handleSize(withFiltro: boolean, isModal: boolean) {
    if (!isModal) return withFiltro ? 541 : 288
    return withFiltro ? 410 : 410
  }

  opcionesDropdown(row: any): DropdownOption[] {
    return [
      {
        icon: 'trazabilidad',
        text: 'Trazabilidad',
        action: () => this.modalsComercialLogisticaService.openTrazabilidad(row.numint)
      },
      {
        icon: 'trazabilidad',
        text: 'Detalles',
        action: () => this.abrirDetalle(row.numint)
      },
      {
        icon: 'imprimir',
        text: 'Imprimir comprobante',
        action: () => this.impresionesComercialService.printPorTipoDocumentoPDF(row)
      },
      {
        icon: 'trazabilidad',
        text: 'Documentos Adjuntos',
        action: () => this.adjuntosActionsService.openAdjuntosCab(row.tipdoc, row.numint)
      }
    ]
  }

  getCxcByCliente(reaload: boolean = false) {
    this.estadoCuentaService.findCxcByCliente(this.codcli, this.solopendientes, this.incdocdes, this.ubicacion()).subscribe({
      next: (res) => this.handleSuccesResult(res, reaload),
      error: () => handleEmptyResult(this.dataList, this.withFiltro, this.toast)
    })
  }

  handleSuccesResult(res: any, reaload: boolean) {
    if (!reaload) {
      this.withFiltro.set(false)
    }

    const { lista, resumen } = res
    this.dataList.set(this.formateadorService.procesarLista(lista, this.tableHeaderDetalle))
    this.resumen.set(this.formateadorService.procesarLista(resumen, this.tableHeaderResumen))
  }

  getClienteCredito() {
    this.clienteManager.findCreditoByCliente(this.codcli).subscribe({
      next: (res) => this.clienteCredito = res,
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  abrirDetalle(numint: number) {
    this.modalCxcService.openDetalleClienteCxc(this.codcli, this.solopendientes, this.incdocdes, this.ubicacion(), numint)
  }


  getUbicacion(codubi: number) {
    const encontrar = this.ubicacionesList().find(item => item.codubi == codubi)
    return encontrar ? encontrar.desubi : ''
  }
  openModalImprimirEECC(tipo: 'garantia' | 'representante') {
    this.modalCxcService.openModalImprimirEECC((result) => {
      const dataSender = {
        codcli: this.codcli,
        garantia: result.garantia ? 1 : 2,
        letrastercero: result.garantia ? 1 : 2,
        incdocdes: this.incdocdes ? 'S' : 'N',
        solpen: this.solopendientes ? 'S' : 'N',
        ubicacion: tipo == 'garantia' ? '1' : this.ubicacion().toString()
      }
      this.impresionesCxcService.printPendientesGarantiaV2PDF(dataSender);
    })
  }
  imprimirDocumentosCancelados(orderby: number) {
    this.impresionesCxcService.printDocumentosCanceladosPDF(this.codcli, '2000-01-01', this.recursos.getFechaActual(), this.documentosCobranzaList(), this.librosCuentasCobrarList(), orderby);
  }
  onDownloadExcelEstadoCuentaPendientes() {
    this.descargasCxcService.downloadEstadoCuentaPendientesExcel(this.codcli, this.solopendientes, this.incdocdes, this.ubicacion().toString(),
      'ReporteDocumentosPorCobrar.xlsx')
  }

}
