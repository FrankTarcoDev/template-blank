import { Component, computed, HostListener, inject, signal } from '@angular/core';
import { ImpresionesComercialService } from '@comercial/shared/data-access/impresiones-comercial.service';
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model';
import { datatableDetalleComercialLogistica } from '@shared/modulos/comercial-logistica/utils/datatable';
import { SesionService } from 'core-tsi';
import { ImpresionesLogisticaService } from 'modulos/logistica/shared/data-access/impresiones-logistica.service';
import { ActualizacionManualCostosManagerService } from 'modulos/logistica/shared/services/actualizacion-manual-costos-manager.service';
import { AlertErrorService, ButtonComponent, DobleInputComponent, InputComponent, InputRadioComponent, MdGenericoComponent, TableDetalleComponent, ToastService } from 'ng-components-tsi';
import { cleanNumber, constosSubEspecial, createFormatNumber, FACTORES, formatNumber, FORMULARIOS, ItemGenerico, PERMISOS } from 'shared-tsi';
import { ImpresionesGeneralService } from '../../data-access/impresiones-general.service';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { GuiaInternaServiciosDespachoManagerService } from 'modulos/logistica/guia-interna-servicios-despacho/data-access/guia-interna-servicios-despacho-manager.service';
import { GuiaRemisionManagerService } from '@comercial/guia-remision/data-access/guia-remision-manager.service';
import { catchError, forkJoin, throwError } from 'rxjs';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { buildDetalleManualDatosColumnConfig } from './helper/generate-detalle-config';
import { calcularLargoPieza } from '@shared/modulos/comercial-logistica/helper/calcular-actions';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-md-actualizacion-manual-datos',
  imports: [MdGenericoComponent,ButtonComponent,InputComponent, DobleInputComponent, InputRadioComponent, TableDetalleComponent],
  templateUrl: './md-actualizacion-manual-datos.component.html',
  styleUrl: './md-actualizacion-manual-datos.component.scss'
})
export class MdActualizacionManualDatosComponent {
  private actualizacionManualCostosManagerService = inject(ActualizacionManualCostosManagerService)
  private impresionesComercialService = inject(ImpresionesComercialService)
  private impresionesLogisticaService = inject(ImpresionesLogisticaService)
  private impresionesGeneralService = inject(ImpresionesGeneralService)
  private guiaInternaServiciosDespachoManagerService = inject(GuiaInternaServiciosDespachoManagerService)
  private guiaRemisionManagerService = inject(GuiaRemisionManagerService)
  private readonly toast = inject(ToastService)
  private readonly sesion = inject(SesionService)
  private alertErrorService = inject(AlertErrorService)
  private activeModal = inject(NgbActiveModal)
   private readonly decimalPipe = inject(DecimalPipe)
  title = 'Actualización manual de datos'
  padding = 'pb-2'
  wlabel = 110
  wlabel2 =  signal<number>(80)
  sender = signal<any>({})
  igvList: ItemGenerico[] = [
    { codigo: 'S', descri: 'Sí' },
    { codigo: 'N', descri: 'No' }
  ]
  detalle = signal<DetalleDocumentosCab[]>([])
  hasDetalle = computed(() => this.detalle().length > 0)
  tableHeader = [...datatableDetalleComercialLogistica]
  disabledTc = signal<boolean>(true)
  disabledIgv = signal<boolean>(true)
  readonly docsEnvioKardex = new Set([TIPO_DOCUMENTO.GUIA_REMISION, TIPO_DOCUMENTO.GUIA_INTERNA,TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION, TIPO_DOCUMENTO.GUIA_INTERNA_SERVICIOS])
  readonly docsCtaCte = new Set([TIPO_DOCUMENTO.FACTURA, TIPO_DOCUMENTO.BOLETA, TIPO_DOCUMENTO.NOTA_CREDITO, TIPO_DOCUMENTO.NOTA_DEBITO, TIPO_DOCUMENTO.COMPROBANTE_PERCEPCION])
  canEnviarKardex = computed(() => this.docsEnvioKardex.has(this.sender().tipdoc))
  canEnviarCtaCte = computed(() => this.docsCtaCte.has(this.sender().tipdoc))
  private _enviarKardexGuiaInterna = this.sesion.getPropiedadByKey(PERMISOS.enviarKardexGuiaInterna.key)
  factorCantidad = this.sesion.getFactorByKey(FACTORES.numeroDeDecimalesParaCantidadEnLogistica.key)
  @HostListener('window:resize', ['$event'])
  onResize(event: any) { 
    const width = (event.target as Window).innerWidth

    if (width <= 767) {
        this.wlabel2.set(this.wlabel)
        return
    }
    this.wlabel2.set(80)
  }

  ngOnInit() {
    this.getDetalle()
    this.findDetalle()
  }
  getDetalle() { buildDetalleManualDatosColumnConfig(this, FORMULARIOS.modal_detalle_actualizacionManualCostos) }
  findDetalle() {
    this.actualizacionManualCostosManagerService.findCostoDocumento(this.sender().numint).subscribe({
      next: (res) => { this.detalle.set(res) },
      error: () => this.toast.error('Error', 'Ocurrió un error al cargar los datos del documento.')
    })
  }
  private _buildDetalleActualizado(tipcam: number, incigv: boolean) {
    const incigvValue = incigv ? 'S' : 'N';

    return this.detalle().map(item => ({
      ...item,
      tipcam: this.disabledTc() ? item.tipcam : tipcam,
      incigv: this.disabledIgv() ? item.incigv : incigvValue
    }));
  }
  onCalcular(){
    const { tipcam, incigv } = this.sender()
    const updatedDetalle = this._buildDetalleActualizado(tipcam, incigv)
    this.detalle.set(updatedDetalle)
    const peticiones = updatedDetalle.map(item => this.actualizacionManualCostosManagerService.calculateActualizacionCostos(item))
    forkJoin(peticiones).subscribe({
      next: () => {
        this.toast.success('Éxito', 'Cálculo realizado correctamente.')
      },
      error: (err) => {
        this.alertErrorService.mostrarModalError(err.error.message || 'Ocurrió un error al calcular la actualización de costos.')
      }
    })
  }
  onSave(){
    const { tipcam, incigv } = this.sender()
    const updatedDetalle = this._buildDetalleActualizado(tipcam, incigv)
    const peticiones = updatedDetalle.map(item => this.actualizacionManualCostosManagerService.updateDatos(item).pipe(
      catchError(err => {
        this.alertErrorService.mostrarModalError(err.error.message || 'Ocurrió un error al actualizar el detalle.')
        return throwError(() => err)
      })
    ));
    forkJoin(peticiones).subscribe({
      next: () => {
        this.toast.success('Éxito', 'Se actualizó correctamente.')
        this.activeModal.close()
      },
      error: () => {
        this.alertErrorService.mostrarModalError('Ocurrió un error al actualizar la información.')
      }
    })
  }
  onImprimir(){
    const impresionesMap = {
      [TIPO_DOCUMENTO.FACTURA]:() => this.impresionesComercialService.printVentasFacturaGuiaPDF(3, this.sender().numint, this.sesion.getCia(), TIPO_DOCUMENTO.FACTURA),
      [TIPO_DOCUMENTO.BOLETA]: () => this.impresionesComercialService.printVentasFacturaGuiaPDF(3, this.sender().numint, this.sesion.getCia(), TIPO_DOCUMENTO.BOLETA),
      [TIPO_DOCUMENTO.NOTA_CREDITO]: () => this.impresionesComercialService.printVentasFacturaGuiaPDFv2(TIPO_DOCUMENTO.NOTA_CREDITO, this.sesion.getCia(), this.sender().numint),
      [TIPO_DOCUMENTO.GUIA_INTERNA]: () => this.impresionesLogisticaService.printGuiaInternaPDF(1, this.sender().numint),
      [TIPO_DOCUMENTO.COTIZACION]: () => this.impresionesComercialService.printCotizacionPDF(this.sender().numint),
      [TIPO_DOCUMENTO.ORDEN_PEDIDO]: () => this.impresionesComercialService.printOrdenPedidoPDF(1, this.sender().numint),
      [TIPO_DOCUMENTO.GUIA_REMISION]: () => this.impresionesComercialService.printGuiaRemisionPDF(this.sender().numint, false),
      [TIPO_DOCUMENTO.ORDEN_COMPRA]: () => this.impresionesLogisticaService.printOrdenCompraPDF(1, this.sender().numint),
      [TIPO_DOCUMENTO.ORDEN_COMPRA_IMPORTACION]: () => this.impresionesGeneralService.printOrdenCompraImportacionEstandarPDF(this.sender().numint),
      [TIPO_DOCUMENTO.DOC_IMPORTACION]: () => this.impresionesGeneralService.printDocumentoImportacionEstandarPDF(1, this.sender().numint),
      [TIPO_DOCUMENTO.REQ_COMPRA]: () => this.impresionesLogisticaService.printRequerimientoCompraPDF(1, this.sender().numint),
      [TIPO_DOCUMENTO.REQ_RENDICION]: () => this.impresionesGeneralService.printReqRendicionEstandarPDF(this.sender().numint),
      [TIPO_DOCUMENTO.ORDEN_PRODUCCION]: () => this.impresionesGeneralService.printOrdenProduccionEstandarPDF(1, this.sender().numint)
    }
    const imprimir = impresionesMap[this.sender().tipdoc]
    if(imprimir) imprimir()
  }
  onEnviarKardex(){
    if(!this._enviarKardexGuiaInterna) {
      this.toast.warning('Advertencia', 'No cuenta con la propiedad para enviar al kardex.')
      return
    }
    const mapEnvioKardex = {
      [TIPO_DOCUMENTO.GUIA_INTERNA]: ()=> this._enviarKardexNormal(),
      [TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION]: ()=> this._enviarKardexProduccion(),
      [TIPO_DOCUMENTO.GUIA_REMISION]:()=> this._enviarKardexGuiaRemision(),
      [TIPO_DOCUMENTO.GUIA_INTERNA_SERVICIOS]: ()=> this._enviarKardexNormal()
    }
    
    mapEnvioKardex[this.sender().tipdoc]();
  }
  private _enviarKardexNormal(){
    this.guiaInternaServiciosDespachoManagerService.enviarKardexGuiaInterna(this.sender().numint).subscribe({
      next: (res) => this.toast.success('Éxito', res.message),
      error: (err) => this.alertErrorService.mostrarModalError(err.error.message)
    })
  }
  private _enviarKardexProduccion(){
    this.guiaInternaServiciosDespachoManagerService.enviarKardexGuiaInternaProduccion(this.sender().numint).subscribe({
      next: (res) => this.toast.success('Éxito', res.message),
      error: (err) => this.alertErrorService.mostrarModalError(err.error.message)
    })
  }
  private _enviarKardexGuiaRemision(){
    this.guiaRemisionManagerService.enviarKardex(this.sender().numint).subscribe({
      next: (res) => this.toast.success('Éxito', res.message),
      error: (err) => this.alertErrorService.mostrarModalError(err.error)
    })
  }
  onActualizarRelacion(){
    this.actualizacionManualCostosManagerService.updateSituacionDocumentoRelacion(this.sender().numint).subscribe({
      next: (res) => {
        this.toast.success('Éxito', 'Se actualizó correctamente.')
      },
      error: (err) => this.alertErrorService.mostrarModalError(err.error.message)
    })
  }
  onEnviarCtaCtes(){
    const mapEnvioCtaCte = {
      [TIPO_DOCUMENTO.FACTURA]: ()=> this._enviarCtaCteCPE(),
      [TIPO_DOCUMENTO.BOLETA]: ()=> this._enviarCtaCteCPE(),
      [TIPO_DOCUMENTO.NOTA_CREDITO]: ()=> this._enviarCtaCteCPE(),
      [TIPO_DOCUMENTO.NOTA_DEBITO]: ()=> this._enviarCtaCteCPE(),
      [TIPO_DOCUMENTO.COMPROBANTE_PERCEPCION]: ()=> this._enviarCtaCtePercepcion()
    }
    mapEnvioCtaCte[this.sender().tipdoc]()
  }
  private _enviarCtaCteCPE(){
    this.actualizacionManualCostosManagerService.enviarCtaCteCPE(this.sender().numint).subscribe({
      next: () => this.toast.success('Éxito', 'Se envió a cuenta corriente correctamente.'),
      error: (err) => this.alertErrorService.mostrarModalError(err.error)
    })
  }
  private _enviarCtaCtePercepcion(){
    this.actualizacionManualCostosManagerService.enviarCtaCtePercepcion(this.sender().numint).subscribe({
      next: () => this.toast.success('Éxito', 'Se envió a cuenta corriente correctamente.'),
      error: (err) => this.alertErrorService.mostrarModalError(err.error)
    })
  }
  updateCantidad = (row: any, calcular: boolean) => {
    this.detalle.update((olddata) =>
      olddata.map((item) => {
          if (item.numite == row.numite) {
              let pieza = item.piezas
              const valor = calcular ? calcularLargoPieza(item.largo, pieza) : cleanNumber(pieza)
              item.cantid = formatNumber(this.decimalPipe, valor, createFormatNumber(this.factorCantidad))
          }
          return item
      })
    )
  }
  
  changeLargo = (row: any) => {
    if (constosSubEspecial.includes(row.consto)) this.updateCantidad(row, true)
  }

  changePieza = (row: any) => {
    const esEspecial = constosSubEspecial.includes(row.consto)
    this.updateCantidad(row, esEspecial)
  }
}
