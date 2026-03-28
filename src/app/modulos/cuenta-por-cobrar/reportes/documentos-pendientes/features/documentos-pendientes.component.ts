import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { DescargasCxcService } from '@cuentas-cobrar/planilla-shared/data-access/descargas-cxc.service';
import { ImpresionesCxcService } from '@cuentas-cobrar/planilla-shared/data-access/impresiones-cxc.service';
import { RecursosCuentaCobrarPagarService } from '@shared/modals/cuentas-cobrar-pagar/data-access/recursos-cuenta-cobrar-pagar.service';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { SesionService } from 'core-tsi';
import { ButtonComponent, CheckBoxComponent, DobleInputComponent, InputComponent, ListOptionComponent, ListSituacionesComponent } from 'ng-components-tsi';
import {  NgTemplateOutlet } from '@angular/common';
import { ORDER_BY_LIST, REPORT_CONFIG, REPORTE } from '../utils/constantes';
import { LibroContableService } from '@contabilidad/configuracion/libros-contables/data-access/libro-contable.service';
import { RecursosService } from '@shared/data-access/recursos.service';
import { createDataRequestDocumentosCancelados, createDataRequestDocumentosPendientes, createDataRequestDocumentosPendientesFecha } from '../utils/documentos-pendientes-mappers';

@Component({
  selector: 'app-documentos-pendientes',
  imports: [ButtonComponent,DobleInputBuscarComponent, DobleInputComponent,CheckBoxComponent,ListSituacionesComponent,NgTemplateOutlet,InputComponent,ListOptionComponent],
  templateUrl: './documentos-pendientes.component.html',
  styleUrl: './documentos-pendientes.component.scss'
})
export class DocumentosPendientesComponent {
  private recursosCuentaCobrarPagarService = inject(RecursosCuentaCobrarPagarService)
  private libroContableService = inject(LibroContableService)
  private impresionesCxcService = inject(ImpresionesCxcService)
  private descargasCxcService = inject(DescargasCxcService)
  private sesion = inject(SesionService)
  private recursosService = inject(RecursosService)

  REPORTE = REPORTE
  reporteType  =  input<REPORTE>(REPORTE.DOCUMENTOS_PENDIENTES)
  reportConfig = REPORT_CONFIG
  wlabel = 150
  sender = {
    codcli:'',
    codsuc:-1,
    codven:-1,
    tipDocs:'',
    codUbis:'',
    swincletdes:false,
    numint:'',
    factanti:false,
    grupoeco:'',
    codsucDesc:'',
    codvenDesc:'',
    fdesde: this.recursosService.getPrimerDiaMesActual(),
    fhasta: this.recursosService.getFechaActual(),
    orderby: 0,
    libros: ''
  }
  vendedorList= this.sesion.getVendedores()
  sucursales = this.sesion.getSucursales()
  rxDocumentos = rxResource({
    loader: () => this.recursosCuentaCobrarPagarService.getDocumentosCobranza(60,0)
  })
  documentosList = computed(() => {
    const documentos = this.rxDocumentos.value() ?? [];
    return documentos.map(doc => ({
      ...doc,
      descri: `${doc.tipdoc} - ${doc.descri}`
    }));
  })

  rxUbicaciones = rxResource({
    request: () => {
      const reporte = this.reporteType();
      return reporte !== REPORTE.DOCUMENTOS_CANCELADOS ? reporte : undefined;
    },
    loader: () =>
      this.recursosCuentaCobrarPagarService.getUbicaciones()
  });
  ubicacionesList = computed(() =>{
    const ubicaciones = this.rxUbicaciones.value() ?? [];
    return ubicaciones.map(ubi => ({
      ...ubi,
      desubi: `${ubi.codubi} - ${ubi.desubi}`
    }))
  })
  ubicacionesSelected = signal<any>([])
  orderByList = ORDER_BY_LIST
  rxLibros = rxResource({
    request: () => {
      const reporte = this.reporteType();
      return reporte == REPORTE.DOCUMENTOS_CANCELADOS ? true : undefined;
    },
    loader: () => this.libroContableService.findOfCuentasCobrar()
  })
  librosList = computed(() => {
    const libros = this.rxLibros.value() ?? [];
    return libros.map(libro => ({
      ...libro,
      descri: `${libro.codlib} - ${libro.descri}`
    }))
  })

  constructor(){
    effect(() => {
      const ubicaciones = this.ubicacionesList();
      if (!ubicaciones?.length) return;

      const indices = ubicaciones
        .map((ubi, index) => ubi.codubi == 1 ? index : -1)
        .filter(index => index != -1);

      this.ubicacionesSelected.set(indices);
    });
  }

  onImprimir(){
    const ejecutarImpresion = {
      [REPORTE.DOCUMENTOS_PENDIENTES]: () => this.impresionesCxcService.printEstadoCuentaDocumentosPendientesPDF(createDataRequestDocumentosPendientes(this.sender, this.vendedorList, this.sucursales)),
      [REPORTE.DOCUMENTOS_CANCELADOS]: () => this.impresionesCxcService.printDocumentosCanceladosPDF(this.sender.codcli, this.sender.fdesde, this.sender.fhasta, this.sender.tipDocs, this.sender.libros, this.sender.orderby),
      [REPORTE.DOCUMENTOS_PENDIENTES_FECHA]: () => this.impresionesCxcService.printDocumentosPendientesFechaPDF(createDataRequestDocumentosPendientesFecha(this.sender)),
    }
    ejecutarImpresion[this.reporteType()]()
  }
  onImprimirEstadoCuenta(){
   this.impresionesCxcService.printEstadoCuentaDocumentosPendientesV2PDF(createDataRequestDocumentosPendientes(this.sender, this.vendedorList, this.sucursales))
  }
  onDownloadExcel(){
    const ejecutarDescarga = {
      [REPORTE.DOCUMENTOS_PENDIENTES]: () => this.descargasCxcService.downloadEstadoCuentaDocumentosPendientesExcel(createDataRequestDocumentosPendientes(this.sender, this.vendedorList, this.sucursales), 'documentos_pendientes.xlsx'),
      [REPORTE.DOCUMENTOS_CANCELADOS]: () => this.descargasCxcService.downloadDocumentosCanceladosExcel(createDataRequestDocumentosCancelados(this.sender), 'documentos_cancelados.xlsx'),
      [REPORTE.DOCUMENTOS_PENDIENTES_FECHA]: () => this.descargasCxcService.downloadDocumentosPendientesFechaExcel(createDataRequestDocumentosPendientesFecha(this.sender), 'documentos_pendientes_fecha.xlsx')
    }
    ejecutarDescarga[this.reporteType()]()
  }
}
