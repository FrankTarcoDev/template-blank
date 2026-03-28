import { Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { MdDocumentosAdjuntosComponent } from '../../../general/features/md-documentos-adjuntos/md-documentos-adjuntos.component';
import { DetalleDocumentoService } from '../../../../data-access/detalle-documento/detalle-documento.service';
import { RecursosService } from '../../../../data-access/recursos.service';
import { dataTableDetallePercepcion, dataTableMaterialesDetalle } from '../../../general/utils/datatable';
import { DocumentoResponse } from '../../../../models/detalle-documento/documento-response.model';
import { ClaseCabecera } from '../../../../models/general/recursos.model';
import { AlertErrorService, ButtonComponent, DobleInputComponent, DropdownMenuComponent, handleErrorsApi, handleResource, InputClaseComponent, InputRadioComponent, MdGenericoComponent, NavTabsComponent, TabItemComponent, TableAdvanceComponent, TableData, ToastService } from 'ng-components-tsi';
import { SesionService } from 'core-tsi';
import { FACTORES, FORMULARIOS, ItemGenerico, obtenerTipoClases, PERMISOS, validaArray } from 'shared-tsi';
import { ImpresionesComercialService } from '../../../../../modulos/comercial/shared/data-access/impresiones-comercial.service';
import { ModalsComercialLogisticaService } from '../../data-access/modals-comercial-logistica.service';
import { printDocumento } from '@shared/utils/general/functions';
import { ImpresionesGeneralService } from '../../data-access/impresiones-general.service';
import { ImpresionesLogisticaService } from 'modulos/logistica/shared/data-access/impresiones-logistica.service';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { buttonPropertiesAcciones, buttonPropertiesContabilidad } from './utils/constantes';
import { SunatService } from '@shared/modulos/comercial-logistica/data-access/sunat.service';
import { DescargasComercialService } from '@comercial/shared/data-access/descargas-comercial.service';
import { ImpresionesContabilidadService } from '@contabilidad/shared/data-access/impresiones-contabilidad.service';
import { ModalsCxcService } from '@cuentas-cobrar/planilla-shared/data-access/modals-cxc.service';
import { opcionesDropdownContabilidad, opcionesDropdownPDF } from './helper/crear-menu-list';
import { ROLES_USER } from '@shared/utils/constantes';
import { EnviarCorreoService } from '@shared/data-access/enviar-correo.service';
import { DescargasModalsComercialLogisticaService } from '../../data-access/descargas-modals-comercial-logistica.service';
import { TabInformacionEditableComponent } from './ui/tab-informacion-editable/tab-informacion-editable.component';
import { InputComponent } from '@shared/utils/general/input/input.component';
import { NgTemplateOutlet } from '@angular/common';
import { SITUACIONES_COTIZACION } from '@comercial/cotizacion/helper/crear-opciones-menu-list';
import { SharedManagerComercialService } from '@shared/data-access/comercial-logistica/shared-manager-comercial.service';

@Component({
  selector: 'app-md-detalle-documento',
  imports: [MdGenericoComponent, ButtonComponent, InputComponent, DobleInputComponent, NavTabsComponent, TabItemComponent, InputRadioComponent, InputClaseComponent, MdDocumentosAdjuntosComponent, TableAdvanceComponent, DropdownMenuComponent, TabInformacionEditableComponent, NgTemplateOutlet],
  templateUrl: './md-detalle-documento.component.html'
})

export class MdDetalleDocumentoComponent {

  private detalleDocumentoService = inject(DetalleDocumentoService)

  private readonly sharedManager = inject(SharedManagerComercialService)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly impresionesGeneralService = inject(ImpresionesGeneralService)
  private readonly impresionesComercialService = inject(ImpresionesComercialService)
  private readonly impresionesLogisticaService = inject(ImpresionesLogisticaService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly sesion = inject(SesionService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)
  private readonly sunatService = inject(SunatService)
  private readonly descargasComercialService =  inject(DescargasComercialService)
  private readonly impresionesContabilidadService = inject(ImpresionesContabilidadService)
  private readonly descargasModalsComercialLogisticaService = inject(DescargasModalsComercialLogisticaService)
  private readonly modalCxcService = inject(ModalsCxcService)
  private enviarCorreoService = inject(EnviarCorreoService)

  documento = signal<DocumentoResponse>({} as DocumentoResponse)
  tipoDocumento = signal<number>(null)
  detalleDocumento = signal<any[]>([])

  tipoDocumentosList = signal<any[]>([])
  
  situaciones = [
    { situac: "A", situacDesc: "Emitida" },
    { situac: "J", situacDesc: "Anulada" },
    { situac: "I", situacDesc: "Cerrada" },
    { situac: "L", situacDesc: "Liquidada" }
  ]
  tipoIGVList: ItemGenerico[] = [
    { codigo: 'S', descri: 'Sí' },
    { codigo: 'N', descri: 'No' }
  ]
  tipoVentaList: ItemGenerico[] = [
    { codigo: 1, descri: 'Nacional' },
    { codigo: 2, descri: 'Exportación' }
  ]
  tipoVenta2List: ItemGenerico[] = [
    { codigo: 'I', descri: 'Ingreso' },
    { codigo: 'S', descri: 'Salida' }
  ]

  notificacionUsecase = signal<boolean>(false) // ESTE CONTROLA CUANDO ES NOTIFICACIONES

  clasesCabecera = rxResource({
    request: this.tipoDocumento,
    loader: () => {
      const tipDoc = this.tipoDocumento()
      if (tipDoc == null || this.notificacionUsecase()) return of([])
      return this.recursos.findAllClasesByTipoDoc(tipDoc)
    }
  })

  triggerProyectos = computed(() => this.notificacionUsecase() ? null : true)
  rxProyectos = handleResource(() => this.recursos.getProyectos('', 60, 0), this.triggerProyectos)
  proyectosList = computed(() => this.proyectosResolver(this.rxProyectos.value()) )

  tableHeaderDetalleGeneral = signal<TableData[]>([])
  tableHeaderDetallePercepcion = signal<TableData[]>(dataTableDetallePercepcion)
  tableHeaderMateriales = signal<TableData[]>(dataTableMaterialesDetalle)
  selectedRow = signal<any>(null)

  activeTab = signal<number>(1)
  dataTab = signal<any>({
    general: { title: 'General', active: 1 },
    clases: { title: 'Clases', active: 2 },
    adjuntos: { title: 'Documentos adjuntos', active: 3 },
    proyecto: { title: 'Proyecto', active: 4 },
    glosa: { title: 'Glosa', active: 5 }
  })

  activeTabDetalle = signal<number>(1)
  dataTabDetalle = signal<any>({
    detalleGeneral: { title: 'Detalle', active: 1 },
    materiales: { title: 'Materiales', active: 2 },
    detallePercepcion: { title: 'Detalle', active: 3 }
  })
  canViewDowndload = computed(() => {
    const tipdoc = this.documento().tipdoc
    return new Set([TIPO_DOCUMENTO.COTIZACION, TIPO_DOCUMENTO.ORDEN_PEDIDO]).has(tipdoc)
  })
  canViewActions = computed(() => {
    const tipdoc = this.documento().tipdoc
    return (new Set([TIPO_DOCUMENTO.FACTURA, TIPO_DOCUMENTO.BOLETA, TIPO_DOCUMENTO.COMPROBANTE_PERCEPCION,TIPO_DOCUMENTO.NOTA_CREDITO,TIPO_DOCUMENTO.NOTA_DEBITO,TIPO_DOCUMENTO.GUIA_REMISION]).has(tipdoc)) && this.documento().situacfe != null
  })
  canViewContabilidad = computed(() => {
    const {tipdoc, codmot, id} = this.documento()
    return (new Set([TIPO_DOCUMENTO.FACTURA, TIPO_DOCUMENTO.BOLETA, TIPO_DOCUMENTO.COMPROBANTE_PERCEPCION,TIPO_DOCUMENTO.NOTA_CREDITO,TIPO_DOCUMENTO.NOTA_DEBITO]).has(tipdoc)) || (TIPO_DOCUMENTO.GUIA_INTERNA == tipdoc && codmot == 28 && id == 'I')
  })
  canViewGestionCobranza = computed(() => {
    const tipdoc = this.documento().tipdoc
    return new Set([TIPO_DOCUMENTO.FACTURA, TIPO_DOCUMENTO.BOLETA, TIPO_DOCUMENTO.NOTA_CREDITO,TIPO_DOCUMENTO.NOTA_DEBITO]).has(tipdoc)
  })
  canViewActualizacionManual = computed(() => {
    const tipdoc = this.documento().tipdoc
    return (TIPO_DOCUMENTO.COMPROBANTE_PERCEPCION != tipdoc) && (new Set([ROLES_USER.ADMIN,ROLES_USER.DEVELOPER]).has(this.sesion.getSession().rolId))
  })
  canViewDescargar = computed(() => {
    const tipdoc = this.documento().tipdoc
    return new Set([TIPO_DOCUMENTO.COTIZACION, TIPO_DOCUMENTO.ORDEN_PEDIDO]).has(tipdoc)
  })
  canViewTabInfoEditable = computed(() => {
    const tipdoc = this.documento().tipdoc
    return new Set([TIPO_DOCUMENTO.ORDEN_PEDIDO, TIPO_DOCUMENTO.GUIA_REMISION]).has(tipdoc)
  })

  canViewVisar = computed(() => this.documento()?.situac == SITUACIONES_COTIZACION.EMITIDA )

  readonly nameApprove = {
    [TIPO_DOCUMENTO.COTIZACION]:'Aprobada por cliente',
    [TIPO_DOCUMENTO.ORDEN_PEDIDO]:'Aprobar/Desaprobar',
    [TIPO_DOCUMENTO.ORDEN_COMPRA]: 'Aprobar/Desaprobar',
    [TIPO_DOCUMENTO.ORDEN_DEVOLUCION]: 'Aprobar',
    [TIPO_DOCUMENTO.ORDEN_COMPRA_IMPORTACION]:'Aprobar/Desaprobar'
  }
  nameButtonApprove = computed(() => this.nameApprove[this.tipoDocumento()] ?? 'Aprobar/Desaprobar')

  readonly permissionsApprove = {
    [TIPO_DOCUMENTO.ORDEN_COMPRA]: this.sesion.getPropiedadByKey(PERMISOS.aprobarOrdencompra.key),
    [TIPO_DOCUMENTO.ORDEN_PEDIDO]: this.sesion.getPropiedadByKey(PERMISOS.aprobarOrdenpedido.key),
    [TIPO_DOCUMENTO.ORDEN_DEVOLUCION]: this.sesion.getPropiedadByKey(PERMISOS.aprobarOrdendevolucion.key)
  }

  readonly statusApprove = ['B', 'J']
  readonly excludedApproveDocs = [TIPO_DOCUMENTO.REQ_COMPRA, TIPO_DOCUMENTO.REQ_COMPRA_IMPORTACION ]

  canViewApprove = computed(() => {
    const doc = this.documento()
    if (!doc) return false
    const { situac, situacda: status, tipdoc } = doc

    if (!tipdoc) return false
    if(situac != SITUACIONES_COTIZACION.VISADA) return false

    const hasPermission = this.permissionsApprove[tipdoc] ?? true
    if(!hasPermission ) return false
    if(this.statusApprove.includes(status)) return false
    if(this.excludedApproveDocs.includes(tipdoc)) return false
    return true

  })

  opcionesDropdownAcciones() {
    const funciones = {
      actualizarCDR: () => this._actualizarCDR(),
      descargarXML: () => this.descargasComercialService.downloadXMLZipPorDocumento(this.documento().tipdoc, this.documento().numint, `${this.sesion.getSession().ruc}-0${this.documento().tipdoc}-${this.documento().series}-${this.documento().numdoc}`),
      descargarCDR: () => this.descargasComercialService.downloadCDRZipPorDocumento(this.documento().tipdoc, this.documento().numint, `R-${this.sesion.getSession().ruc}-0${this.documento().tipdoc}-${this.documento().series}-${this.documento().numdoc}`),
      enviarPorCorreo: () => this._enviarCorreo(),
      descargarPDF: () => this.descargasModalsComercialLogisticaService.downloadPorDocumentoPDF(this.documento().tipdoc, this.documento().numint, this.documento().series, this.documento().numdoc)
    }
    return opcionesDropdownPDF(this.documento(), funciones)
  }
  opcionesDropdownContabilidad() {
    const funciones = {
      imprimirAsientoEnProceso: () => this.impresionesContabilidadService.printAsientoProcesoPDF(this.documento().libro, this.documento().periodo, this.documento().mes, this.documento().asiento),
      imprimirAsientoContabilizado: () => this.impresionesContabilidadService.printAsientoContabilizadoPDF(this.documento().libro, this.documento().periodo, this.documento().mes, this.documento().asiento),
      contabilizar: () => this.contabilizar()
    }
    return opcionesDropdownContabilidad(funciones)
  }
  buttonPropertiesAcciones = buttonPropertiesAcciones
  buttonPropertiesContabilidad = buttonPropertiesContabilidad

  ngOnInit() {
    this.getDetalle()
    this.getTipoDocumento()
    this.getUsuarios()
    // this.getProyectos()
  }

  getDetalle() {
    const form = this.sesion.getGrilla(FORMULARIOS.modal_consulta_detalleDocumento)
    form.length && this.tableHeaderDetalleGeneral.set([{
      tipo: 'radio-input',
      caption: 'Mat',
      fieldname: 'mat',
      event: true,
      condition: (row: any) => row.materiales?.length > 0
    }, ...form])
  }

  getDocumento() {
    this.detalleDocumentoService.getDocumentoByNumint(this.documento().numint).subscribe({
      next: (res: any) => {
        this.documento.set(res)
        this.detalleDocumento.set(res.detalle)
        this.tipoDocumento.set(res.tipdoc)
        const esPercepcion = res.tipdoc == TIPO_DOCUMENTO.COMPROBANTE_PERCEPCION
        this.dataTab.set(esPercepcion
          ? {
            general: { title: 'General', active: 1 },
            adjuntos: { title: 'Documentos adjuntos', active: 2 }
          }
          : {
            general: { title: 'General', active: 1 },
            clases: { title: 'Clases', active: 2 },
            adjuntos: { title: 'Documentos adjuntos', active: 3 },
            proyecto: { title: 'Proyecto', active: 4 },
            glosa: { title: 'Glosa', active: 5 },
            ...(this.canViewTabInfoEditable() && { infoEditable: { title: 'Información editable', active: 6 } })
          }
        )
        this.dataTabDetalle.set(esPercepcion
          ? { detallePercepcion: { title: 'Detalle', active: 1 } }
          : {
            detalleGeneral: { title: 'Detalle', active: 1 },
            materiales: { title: 'Materiales', active: 2 }
          }
        )
      },
      error: err => handleErrorsApi(err.error, this.alertErrorService)
    })
  }

  showMateriales(row: any) { this.selectedRow.set(row.materiales) }

  getTipoDocumento() {
    this.recursos.getTipoDocumentoForService('', '').subscribe({
      next: (res) => { this.tipoDocumentosList.set(res) },
      error: () => { this.tipoDocumentosList.set([]) }
    })
  }

  getUsuarios() {
    this.recursos.getUsuarios('', '').subscribe({
      next: (usuarios: any[]) => {
        const usuario = usuarios.find(u => u.coduser == this.documento().usuari)
        if (usuario) this.documento().descusuario = usuario.nombres
      }
    })
  }

  proyectosResolver = (data: any) => {
    if(!validaArray(data)) return []
    return data.list.map(p => ({ ...p, situac: new Map(this.situaciones.map(s => [s.situac, s.situacDesc])).get(p.situac) ?? p.situac }))
  }

  crearTitleClase(item: ClaseCabecera): string { return `${item.clase} ${item.descri}` }

  getClase(data: ClaseCabecera): string { return obtenerTipoClases(data) }

  updateClases() {
    this.detalleDocumentoService.updateClases(this.documento().numint, this.documento().clases).subscribe({
      next: () => { this.toast.success('Éxito', 'Se guardó correctamente.') },
      error: (err) => { handleErrorsApi(err.error, this.alertErrorService) }
    })
  }

  updateProyecto() {
    const sender = {
      numint: this.documento().numint,
      proyec: this.documento().proyec
    }
    this.detalleDocumentoService.updateProyecto(sender).subscribe({
      next: () => { this.toast.success('Éxito', 'Se modificó correctamente.') },
      error: (err) => { handleErrorsApi(err.error, this.alertErrorService) }
    })
  }

  updateGlosa() {
    const sender = {
      fentreg: this.documento().fentreg,
      glossext: this.documento().glossext,
      numint: this.documento().numint,
      numped: this.documento().numped,
      observ: this.documento().observ,
      presen: this.documento().presen
    }
    this.detalleDocumentoService.updateGlosa(sender).subscribe({
      next: () => {
        this.toast.success('Éxito', 'Se modificó correctamente.')
        this.getDocumento()
      },
      error: (err) => { handleErrorsApi(err.error, this.alertErrorService) }
    })
  }

  async printPDF(tipdocparam?: number, row?: any) {
    const data = this.documento()
    const tipdoc = tipdocparam ?? data.tipdoc
    const numint = row?.numintfac ?? data.numint
    printDocumento(
      { tipoDocumento: tipdoc, numint, isDetalle: true },
      { comercial: this.impresionesComercialService, logistica: this.impresionesLogisticaService, general: this.impresionesGeneralService }
    )
  }

  trazabilidad() { this.modalsComercialLogisticaService.openTrazabilidad(this.documento().numint) }
  openActualizacionManual() {  
    this.modalsComercialLogisticaService.openActualizacionManual(this.documento())
  }
  openGestionCobranza() {
     this.modalCxcService.openModalDocumentoPendiente(this.documento().numint) 
  }
  private _actualizarCDR() { 
    this.sunatService.updateCdr(this.documento().tipdoc, this.documento().numint).subscribe({
      next: (res) => {
        if (res != null && res.responseCode == "0") {
          this.toast.success('Éxito', res.responseDescription)
        } else if (res != null && res.responseCode == "0004") {
          this.toast.success('Éxito', res.responseDescription + ' ' + res.responseCode)
        } else {
          this.toast.warning('Advertencia', res.responseDescription + ' ' + res.responseCode)
        }
      }, error: (err) => { handleErrorsApi(err.error, this.alertErrorService) }
    }) 
  }
  private _enviarCorreo() {
    const payload = {
      auth: this.sesion.getSession().token,
      id_cia: this.sesion.getIdCia(),
      tipoComprobante: this.documento().tipdoc,
      numints: [this.documento().numint]
    }

    this.enviarCorreoService.enviarCorreo(payload).subscribe({
      next: (res) => {
        if (res.status == 1) {
          this.toast.success('Éxito', res.message)
        } else {
          handleErrorsApi('No se enviaron los documentos.', this.alertErrorService)
        }
      },
      error: () => { handleErrorsApi('No se enviaron los documentos.', this.alertErrorService) }
    })
  }
    contabilizar(){
      this.detalleDocumentoService.generarAsientoVentaPorDocumento(this.documento().numint).subscribe({
        next: (res) => {
          if(res.status == 1){
            this.toast.success('Éxito', res.message)
          } else {
            handleErrorsApi('No se pudo generar el asiento.', this.alertErrorService)
          }
        },
        error: (err) => { handleErrorsApi(err.error, this.alertErrorService) }
      })
    }
    descargarPDF() {
      const data = this.documento()
      this.descargasModalsComercialLogisticaService.downloadPorDocumentoPDF(data.tipdoc, data.numint, data.series, data.numdoc)
    }
    situacionColor(situac: string){
      const situacionColorMap = {
        'J': 'rgb(203, 0, 0)'
      }
      return situacionColorMap[situac] || ''
    }

   visar = async() => {
    const tipdoc = this.documento().tipdoc
    const numint = this.documento().numint
    const success = await this.sharedManager.fetchVisar(tipdoc, numint)
    if(!success) return
    this.toast.success('Éxito', 'El documento ha sido visado correctamente.')
    this.getDocumento()
   }

   approve = () => {
    const document = this.documento()
    if(!document) return
    this.modalsComercialLogisticaService.openAprobarDocumento(document, this.tipoDocumento(), () => this.getDocumento())
   }
}