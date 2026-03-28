import { DecimalPipe, NgClass } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ModalsContabilidadService } from '@contabilidad/modals/data-access/modals-contabilidad.service';
import { RegistroComprasGuiaService } from '@contabilidad/registro-compras/data-access/registro-compras-guia.service';
import { RegistroComprasService } from '@contabilidad/registro-compras/data-access/registro-compras.service';
import { RegistroComprasGuia } from '@contabilidad/registro-compras/models/registro-compras-guia';
import { RegistroComprasGuiaDetalle } from '@contabilidad/registro-compras/models/registro-compras-guia-detalle';
import { RegistroComprasGuiaResponse } from '@contabilidad/registro-compras/models/registro-compras-guia-response';
import { DocumentoRegistroCompras, RegistroComprasRequest } from '@contabilidad/registro-compras/models/registro-compras-request';
import { datatableVincularHerencia, datatableVincularHerencia2 } from '@contabilidad/registro-compras/utils/datatable-vincular-herencia';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { DocumentoPadre } from '@shared/modals/comercial-logistica/features/md-documento-padre/models/documento-padre.model';
import { ImpresionesComercialLogisticaService } from '@shared/modulos/comercial-logistica/data-access/impresiones-comercial-logistica.service';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { SIMBOLO_MONEDA } from '@shared/utils/general/constantes-contabilidad';
import { MdGenericoComponent, ButtonComponent, TableUltimateComponent, handleResource, AlertErrorService, handleErrorsApi, ToastService, SelectedRow, AlertConfirmationService, DropdownOption, DropdownMenuComponent } from "ng-components-tsi";
import { from, mergeMap } from 'rxjs';
import { cleanNumber, sumarValores, validaArray } from 'shared-tsi';


@Component({
  selector: 'app-md-vincular-herencia',
  imports: [MdGenericoComponent, ButtonComponent, TableUltimateComponent, DropdownMenuComponent,DecimalPipe, NgClass],
  templateUrl: './md-vincular-herencia.component.html',
  styles: ``,
  animations: [fadeInOut]
})
export class MdVincularHerenciaComponent {
  private readonly service_compr010_guia = inject(RegistroComprasGuiaService)
  private readonly service = inject(RegistroComprasService)
  private readonly modals = inject(ModalsComercialLogisticaService)
  readonly impresiones = inject(ImpresionesComercialLogisticaService)

  private readonly modalsContabilidad = inject(ModalsContabilidadService)

  readonly alertError = inject(AlertErrorService)
  readonly toast = inject(ToastService)
  readonly alertConfirm = inject(AlertConfirmationService)

  config = computed(() => this.mapData[this.documentoUsecase()])

  title = computed(() => this.config()?.title ?? '')
  textAlerta = `Solo se puede vincular una orden de compra por cada registro de compra.`
  showAlerta = computed(() => this.config()?.showAlerta ?? false)
  header = computed(() => this.config()?.header ?? [])

  documentoUsecase = signal<TIPO_DOCUMENTO>(null)
  tipo: number;
  dataCompras = signal<DocumentoRegistroCompras>(null)
  docume = signal<number>(null)

  triggerOC = computed(() => this.documentoUsecase() == TIPO_DOCUMENTO.ORDEN_COMPRA && !!this.docume() ? true : null)
  triggerGuia = computed(() => this.documentoUsecase() == TIPO_DOCUMENTO.GUIA_INTERNA && !!this.docume() ? true : null)
  triggerGuiaServicios = computed(() => this.documentoUsecase() == TIPO_DOCUMENTO.GUIA_INTERNA_SERVICIOS && !!this.docume() ? true : null)

  rxData = handleResource(() => this.service.findByNumint(this.tipo, this.docume()), this.triggerOC) // data OC
  rxDataGui = handleResource(() => this.service_compr010_guia.findAll(this.tipo, this.docume()), this.triggerGuia) // data Guia
  rxDataGuiServicios = handleResource(() => this.service_compr010_guia.findAllServicios(this.tipo, this.docume()), this.triggerGuiaServicios) // data Guia Servicios

  data = computed<DocumentoRegistroCompras>(() => this.rxData.value() ?? {})
  dataList = computed(() => this.listOC(this.data()))

  dataGui = computed<RegistroComprasGuiaDetalle[]>(() => this.rxDataGui.value() ?? [])
  dataListGui = computed(() => this.listGui(this.dataGui()))

  dataGuiServicios = computed<RegistroComprasGuiaDetalle[]>(() => this.rxDataGuiServicios.value() ?? [])
  dataListGuiServicios = computed(() => this.listGui(this.dataGuiServicios()))

  listFinal = computed(() => this.config()?.list() ?? [])
  haveData = computed(() => this.listFinal().length > 0)
  

  validaNuevo = computed(() => this.config()?.validaNuevo ?? false)

  selected = signal<SelectedRow<any>[]>([])
  haveSelected = computed(() => this.selected().length > 0)

  openDetalleDocumento(numint: number) { this.modals.openDetalleDocumento(numint) }

  importe = computed(() => cleanNumber(this.dataCompras()?.importe ?? 0))
  simbolo = computed(() => SIMBOLO_MONEDA[this.dataCompras()?.moneda] ?? 'S/.' )
  suma = computed(() => sumarValores(this.listFinal(), 'preven')) 
  diferencia = computed(() => cleanNumber(this.importe()) - this.suma())

  footerText = computed(() => `Imp.Tot.Documento: ${this.simbolo()} ${this.dataCompras()?.importe ?? 0} | Imp.Tot.Guías Vinculadas: ${this.suma()}
` )

  private mapData = {
    [TIPO_DOCUMENTO.ORDEN_COMPRA]: {
      title: `Registro de órdenes de compra`,
      list: () => this.dataList(),
      validaNuevo: true,
      showAlerta: true,
      header: datatableVincularHerencia,
      reload: () => this.rxData.reload(),
      delete: () => this.desvincular(),
      numint: 'numintref'
    },
    [TIPO_DOCUMENTO.GUIA_INTERNA]: {
      title: `Registro de guías internas`,
      list: () => this.dataListGui(),
      validaNuevo: false,
      showAlerta: false,
      header: datatableVincularHerencia2,
      reload: () => this.rxDataGui.reload(),
      delete: () => this.desvincularGuia(),
      numint: 'numint'
    },
    [TIPO_DOCUMENTO.GUIA_INTERNA_SERVICIOS]: {
      title: `Registro de guías internas por servicios`,
      list: () => this.dataListGuiServicios(),
      validaNuevo: false,
      showAlerta: false,
      header: datatableVincularHerencia2,
      reload: () => this.rxDataGuiServicios.reload(),
      delete: () => this.desvincularGuia(),
      numint: 'numint'
    }
  }

  opcionesDropdown(row: any): DropdownOption[] {
    return [
      {
        icon: 'imprimir',
        text: 'Imprimir',
        action: () => this.impresiones.printPorTipoDocumentoComercialLogisticaPDF((row.tipdoc ?? this.documentoUsecase()), row[this.config().numint] )
      },
      {
        icon: 'trazabilidad',
        text: 'Ver detalle documento',
        action: () => this.modals.openDetalleDocumento(row[this.config().numint])
      },
    ]
  }


  listGui = (data: RegistroComprasGuiaDetalle[]) => {
    if (!validaArray(data)) return []
    return data
  }

  listOC = (data: DocumentoRegistroCompras) => {
    if (!data) return []
    if (!data.numintref) return []
    return [data]
  }

  private mapModal = {
    [TIPO_DOCUMENTO.ORDEN_COMPRA]: () => this.openVincular(),
    [TIPO_DOCUMENTO.GUIA_INTERNA]: () => this.openVincularGuia(),
    [TIPO_DOCUMENTO.GUIA_INTERNA_SERVICIOS]: () => this.openVincularGuia()
  }

  openAdicionar() {
    const tipo = this.documentoUsecase()
    const open = this.mapModal[tipo]
    if (open) open()
  }

  async openVincular() {
    const { moneda, codpro, razon } = this.data()
    const modal = await this.modals.openDocumentoPadreMejorado<{ first: DocumentoPadre, numint: number, numints: string }>({
      docref: 105, codmon: moneda, simple: true, onlyReturn: true,
      isProveedor: true, codcli: codpro, descli: razon, regcomMode: true, disabledCliente: true, allDisabledCliente: true
    })
    if (!modal) return
    this.saveOC(modal.first)
  }

  async openVincularGuia() {
    const { codsuc, codpro } = this.dataCompras()
    const modal = await this.modalsContabilidad.openModalvincularHerenciaGuia(codsuc, codpro, this.documentoUsecase())
    if (!modal) return
    this.saveGuia(modal)
  }

  saveGuia(list: RegistroComprasGuiaResponse[]) {
    const { tipo, docume } = this.dataCompras()
    const mapList: RegistroComprasGuia[] = list.map(item => ({ tipo, docume, numint: item.NUMINT }))
    from(mapList).pipe(
      mergeMap(item => this.service_compr010_guia.asignarGuia(item))
    ).subscribe({
      next: () => this.succesApi('vincularón'),
      error: (err) => handleErrorsApi(err, this.alertError)
    })
  }

  saveOC(oc: DocumentoPadre) {
    const sender: RegistroComprasRequest = this.mapperUpdateOC(oc)
    this.service.update(sender).subscribe({
      next: () => this.succesApi(!!oc ? 'vinculadó' : 'desvinculó'),
      error: (err) => handleErrorsApi(err, this.alertError)
    })
  }

  succesApi(action: string) {
    this.config()?.reload()
    this.toast.success('Exito', `Se ${action} correctamente`)
    this.selected.set([])
  }

  mapperUpdateOC(oc?: DocumentoPadre): RegistroComprasRequest {
    return {
      documento: ({ ...this.data(), numintref: oc ? oc.numint : null, ocomnum: oc ? oc.numdoc : null, ocomser: oc ? oc.series : null })
    }
  }

  async desvincular() {
    const confirm = await this.alertConfirm.mostrarModalConfirmacion({ showTextarea: false, texto: `¿Está seguro que desea desvincular la orden de compra?` })
    if (!confirm) return
    this.saveOC(null)
  }

  async desvincularGuia() {
    const rows = this.selected().map(item => item.data)
    if(!validaArray(rows)) {
      this.toast.error('Error', 'No se ha seleccionado ninguna guía para desvincular.')
      return
    }
    const usecase = rows.length > 1 ? 'las guias' : 'la guia'
    const confirm = await this.alertConfirm.mostrarModalConfirmacion({ showTextarea: false, texto: `¿Está seguro que desea desvincular ${usecase}?` })
    if (!confirm) return
    from(rows).pipe(
      mergeMap(item => this.service_compr010_guia.delete(this.tipo, this.docume(), item.numint))
    ).subscribe({
      next:() => this.succesApi('desvincularón'),
      error:(err) => handleErrorsApi(err, this.alertError)
    })
  }

}
