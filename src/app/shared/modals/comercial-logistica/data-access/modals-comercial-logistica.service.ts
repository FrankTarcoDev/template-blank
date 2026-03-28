import { inject, Injectable } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AlertErrorService, configModal, handleErrorsApi, handleModal, handleModalReturn, ToastService } from 'ng-components-tsi';
import { ConsultasModalesComercialLogisticaService } from './consultas-modales-comercial-logistica.service';
import { to, validaArray } from 'shared-tsi';
import { RecursosService } from '@shared/data-access/recursos.service';
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model';
import { HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender';
import { DocumentoResponse, OrdenCompra } from '@shared/models/detalle-documento/documento-response.model';
import { TransportistaModal } from '../features/md-add-edit-transportista/models/transportista-modal';
import { HERENCIA_UNICA } from '@shared/modulos/comercial-logistica/utils/constantes';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { ConfigDocumentoPadre } from '../features/md-documento-padre-mejorado/features/md-documento-padre-mejorado.component';
import { firstValueFrom } from 'rxjs';
import { DetalleDocumentoService } from '@shared/data-access/detalle-documento/detalle-documento.service';
import { TrazabilidadService } from '@shared/data-access/trazabilidad/trazabilidad.service';

@Injectable({
  providedIn: 'root'
})

export class ModalsComercialLogisticaService {

  private consultasModalesComercialLogisticaService = inject(ConsultasModalesComercialLogisticaService)
  private detalleDocumentoService = inject(DetalleDocumentoService)
  private trazabilidadService = inject(TrazabilidadService)

  private readonly modalService = inject(NgbModal)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)

  async openTransportista<T>(data: TransportistaModal, fn: (data: T) => void) {
    const { MdAddEditTransportistaComponent } = await import('../features/md-add-edit-transportista/md-add-edit-transportista.component')
    const isEdit = !!data
    const _modalRef = this.modalService.open(MdAddEditTransportistaComponent, configModal('md'))
    if (isEdit) {
      const { modalidad, indclientrans } = data
      _modalRef.componentInstance.dataTransportista = data
      _modalRef.componentInstance.modalidad.set(modalidad ?? 1)
      _modalRef.componentInstance.propiaUnidad.set(indclientrans ?? false)
    }
    handleModal(_modalRef, (result: T) => fn(result))
  }

  async openDireccionEnvio<T>(codigo: number, ubigeo: string, direcc: string, fn: (data: T) => void, codsuc?: number) {
    const { MdAddEditDireccionEnvioComponent } = await import('../features/md-add-edit-direccion-envio/md-add-edit-direccion-envio.component')
    const _modalRef = this.modalService.open(MdAddEditDireccionEnvioComponent, configModal('md'))
    _modalRef.componentInstance.opcionSelected.set(codigo ?? 1)
    _modalRef.componentInstance.codigoSelected.set(+codsuc)
    _modalRef.componentInstance.sender.ubigeo = ubigeo
    _modalRef.componentInstance.sender.direcc = direcc
    handleModal(_modalRef, (result: T) => fn(result))
  }

  async openArticuloPorCliente(row: DetalleDocumentosCab, sender: HeaderDataSender) {
    const { MdBuscarVentaArticuloClienteComponent } = await import('@shared/modals/comercial-logistica/features/md-buscar-venta-articulo-cliente/features/md-buscar-venta-articulo-cliente.component')
    const { tipinv, codart, desart } = row
    const { codcli, razonc } = sender
    const _modalRef = this.modalService.open(MdBuscarVentaArticuloClienteComponent, configModal())
    _modalRef.componentInstance.sender.tipinv = tipinv
    _modalRef.componentInstance.sender.codart = codart
    _modalRef.componentInstance.sender.desart = desart
    _modalRef.componentInstance.sender.codcli = codcli
    _modalRef.componentInstance.sender.razonc = razonc
    _modalRef.componentInstance.sender.fdesde = this.recursos.getFechaAnioPasado()
    _modalRef.componentInstance.sender.fhasta = this.recursos.getFechaActual()
  }

  async openBusquedaEtiquetas<T>(detalle: DetalleDocumentosCab[], fn: (data: T) => void) {
    const { MdBuscarArticuloEtiquetaComponent } = await import('@shared/modals/comercial-logistica/features/md-buscar-articulo-etiqueta/features/md-buscar-articulo-etiqueta.component')
    const arrayEtiquetas = (detalle ?? []).map(i => i.etiqueta)
    const _modalRef = this.modalService.open(MdBuscarArticuloEtiquetaComponent, configModal())
    _modalRef.componentInstance.etiquetas = arrayEtiquetas
    handleModal(_modalRef, (result: T) => fn(result))
  }

  async openBusquedaMasivaPrecios<T>(tipo: number, data: HeaderDataSender, fn: (data: T) => void) {
    const { MdBusquedaMasivaListaPreciosComponent } = await import('@shared/modals/comercial-logistica/features/md-busqueda-masiva-lista-precios/features/md-busqueda-masiva-lista-precios.component')
    const { codtit, femisi, tipcam, codmon, codcli, incigv } = data
    const _modalRef = this.modalService.open(MdBusquedaMasivaListaPreciosComponent, configModal())
    _modalRef.componentInstance.tipo = tipo
    _modalRef.componentInstance.sender.tiplis = codtit
    if (tipo == 2) {
      _modalRef.componentInstance.sender.codprov = codcli
    } else {
      _modalRef.componentInstance.sender.femisi = femisi
      _modalRef.componentInstance.sender.tipcamcab = tipcam
      _modalRef.componentInstance.sender.codmon = codmon
      _modalRef.componentInstance.sender.incigvcab = incigv
    }
    handleModal(_modalRef, (result: T) => fn(result))
  }

  async mostrarStockPorArticulo(tipinv: number, codart: string, desart?: string): Promise<void> {
    const { MdStockAlmacenComponent } = await import('@shared/modals/comercial-logistica/features/md-stock-almacen/md-stock-almacen.component')
    try {
      const result = await this.consultasModalesComercialLogisticaService.getStockAlmacenByArticulo(tipinv, codart, 0)
      if (!validaArray(result)) {
        this.toast.error('Error', 'No se encontraron datos de stock para el artículo seleccionado.')
        return
      }
      const modalRef = this.modalService.open(MdStockAlmacenComponent, configModal('md'))
      modalRef.componentInstance.stockList.set(result)
      modalRef.componentInstance.desart.set(desart ?? '')
      modalRef.componentInstance.emitirCerrar.subscribe(() => modalRef.close())
    } catch (error) {
      this.toast.error('Error', 'No se encontraron datos de stock para el artículo seleccionado.')
    }
  }

  async openOrdenGenerico<T>(ordenCompra: OrdenCompra, title: string, fn: (data: T) => void) {
    const { MdBuscarOrdenGenericoComponent } = await import('../features/md-buscar-orden-generico/md-buscar-orden-generico.component')
    const { contacto, fecha, numero } = ordenCompra ?? {};
    const _modalRef = this.modalService.open(MdBuscarOrdenGenericoComponent, configModal('sm'))
    _modalRef.componentInstance.title.set(title)
    _modalRef.componentInstance.sender.numero = numero ?? ''
    _modalRef.componentInstance.sender.fecha = fecha ?? null
    _modalRef.componentInstance.sender.contacto = contacto ?? ''
    handleModal(_modalRef, (result: T) => fn(result))
  }

  async openConsultaStockAlmacen(forAlmacen?: boolean) {
    const { MdConsultaStockAlmacenesComponent } = await import('../features/md-consulta-stock-almacenes/md-consulta-stock-almacenes.component')
    const _modalRef = this.modalService.open(MdConsultaStockAlmacenesComponent, configModal())
    _modalRef.componentInstance.forAlmacen.set(forAlmacen)
    _modalRef.componentInstance.showTodosAlmacenes.set(!forAlmacen)
    _modalRef.componentInstance.emitirCerrar.subscribe(() => {
      _modalRef.close()
    })
  }

  async openDocumentoPadre<T>(docref: number, codmon: string, codcli: string, descli: string, disabledCliente: boolean, fn: (data: T) => void, isDocOrigen: boolean = false, codmot?: number, updateAlmacen: boolean = false) {
    const modal = await this.openDocumentoPadreMejorado<T>({ docref, codmon, codcli, descli, disabledCliente, isDocOrigen, codmot, updateAlmacenDestino: updateAlmacen })
    if (modal) {
      fn(modal)
      return
    }
  }

  // async openDocumentoPadreReturn<T>(docref: number, codmon: string, codcli: string, descli: string, disabledCliente: boolean, isDocOrigen: boolean = false, codmot?: number, updateAlmacen: boolean = false, simple:boolean = false) {
  //   const { MdDocumentoPadreComponent } = await import('../features/md-documento-padre/features/md-documento-padre.component')
  //   const _modalRef = this.modalService.open(MdDocumentoPadreComponent, configModal('lg'))
  //   _modalRef.componentInstance.docref.set(docref)
  //   _modalRef.componentInstance.sender.moneda = codmon
  //   _modalRef.componentInstance.sender.codmot = codmot ?? null
  //   _modalRef.componentInstance.isRadio.set(HERENCIA_UNICA.includes(docref) || simple)
  //   _modalRef.componentInstance.isDocOrigen.set(isDocOrigen)
  //   _modalRef.componentInstance.updateAlmacen.set(updateAlmacen)
  //   if (disabledCliente) {
  //     _modalRef.componentInstance.sender.codcli = codcli
  //     _modalRef.componentInstance.sender.descli = descli
  //     _modalRef.componentInstance.sender.nocodcli = true
  //   }
  //   return handleModalReturn<T>(_modalRef)
  // }

  async openDocumentoPadreMejorado<T>(config: ConfigDocumentoPadre) {
    const { docref, codmon, codcli, descli, disabledCliente, isDocOrigen, codmot, updateAlmacenDestino, updateAlmacenDefecto, codalmDefecto, desalmDefecto, simple, onlyReturn, regcomMode, isProveedor, allDisabledCliente, isDocVarios } = config
    const { MdDocumentoPadreMejoradoComponent } = await import('../features/md-documento-padre-mejorado/features/md-documento-padre-mejorado.component')
    const _modalRef = this.modalService.open(MdDocumentoPadreMejoradoComponent, configModal('lg'))
    _modalRef.componentInstance.docref.set(docref)
    _modalRef.componentInstance.onlyReturn = onlyReturn ?? false
    _modalRef.componentInstance.regcomMode = regcomMode ?? false
    _modalRef.componentInstance.sender.moneda = codmon
    _modalRef.componentInstance.sender.codmot = codmot ?? null
    _modalRef.componentInstance.isRadio.set(HERENCIA_UNICA.includes(docref) || (simple ?? false))
    _modalRef.componentInstance.isDocOrigen.set(isDocOrigen ?? false)
    _modalRef.componentInstance.updateAlmacenDestino.set(updateAlmacenDestino ?? false)
    _modalRef.componentInstance.updateAlmacenDefecto.set(updateAlmacenDefecto ?? false)
    _modalRef.componentInstance.codalmDefecto.set(codalmDefecto ?? null)
    _modalRef.componentInstance.desalmDefecto.set(desalmDefecto ?? null)
    _modalRef.componentInstance.isProveedor.set(isProveedor ?? false)
    _modalRef.componentInstance.isDocVarios = isDocVarios ?? false
    if (disabledCliente) {
      _modalRef.componentInstance.sender.codcli = codcli
      _modalRef.componentInstance.sender.descli = descli
      _modalRef.componentInstance.sender.disabledCliente = true
      _modalRef.componentInstance.sender.nocodcli = false
    } else {
      _modalRef.componentInstance.sender.nocodcli = true
    }
    // LOGICA ADICIONAR--
    if (allDisabledCliente) {
      _modalRef.componentInstance.sender.nocodcli = true
      _modalRef.componentInstance.sender.showTodosCliente = false
    }
    return handleModalReturn<T>(_modalRef)
  }


  async openReplicarRegistro<T>(fn: (data: T) => void) {
    const { MdReplicarRegistroComponent } = await import('../features/md-replicar-registro/md-replicar-registro.component')
    const _modalRef = this.modalService.open(MdReplicarRegistroComponent, configModal('xs'))
    handleModal(_modalRef, (result: T) => fn(result))
  }

  async openTrazabilidad(numint: number) {
    const [error, data] = await to(firstValueFrom(this.trazabilidadService.getDocumentoByNumint(numint)))
    if (error) return handleErrorsApi(error.error, this.alertErrorService)
    const { MdTrazabilidadComponent } = await import('../features/md-trazabilidad/md-trazabilidad.component')
    const _modal = this.modalService.open(MdTrazabilidadComponent, configModal())
    _modal.componentInstance.dataDocumento.set(data)
  }

  async openDetalleDocumento(numint: number, incMateriales: boolean = false, notificationUsecase: boolean = false) {
    const [error, res] = await to(firstValueFrom(this.detalleDocumentoService.getDocumentoByNumint(numint, incMateriales)))
    if (error) return handleErrorsApi(error.error, this.alertErrorService)
    const { MdDetalleDocumentoComponent } = await import('../features/md-detalle-documento/md-detalle-documento.component')
    const _modal = this.modalService.open(MdDetalleDocumentoComponent, configModal())

    const esPercepcion = res.tipdoc == TIPO_DOCUMENTO.COMPROBANTE_PERCEPCION
    _modal.componentInstance.notificacionUsecase.set(notificationUsecase)
    _modal.componentInstance.documento.set(res)
    _modal.componentInstance.detalleDocumento.set(res.detalle)
    _modal.componentInstance.tipoDocumento.set(res.tipdoc)
    _modal.componentInstance.dataTab.set(
      esPercepcion
        ? {
          general: { title: 'General', active: 1 },
          adjuntos: { title: 'Documentos adjuntos', active: 2 },
        }
        : {
          general: { title: 'General', active: 1 },
          clases: { title: 'Clases', active: 2 },
          adjuntos: { title: 'Documentos adjuntos', active: 3 },
          proyecto: { title: 'Proyecto', active: 4 },
          glosa: { title: 'Glosa', active: 5 },
          ...(_modal.componentInstance.canViewTabInfoEditable() && {
            infoEditable: { title: 'Información editable', active: 6 }
          })
        }
    )
    _modal.componentInstance.dataTabDetalle.set(
      esPercepcion
        ? { detallePercepcion: { title: 'Detalle', active: 1 } }
        : {
          detalleGeneral: { title: 'Detalle', active: 1 },
          materiales: { title: 'Materiales', active: 2 }
        }
    )
  }

  async openAnticipos<T>(codcli: string, incigv: boolean, numintrefs: any[], fn: (data: T) => void) {
    const { MdBuscarAnticiposComponent } = await import('../features/md-buscar-anticipos/md-buscar-anticipos.component')
    const _modalRef = this.modalService.open(MdBuscarAnticiposComponent, { size: 'lg' })
    _modalRef.componentInstance.codcli = codcli
    _modalRef.componentInstance.incigv = incigv ? 'S' : 'N'
    _modalRef.componentInstance.numintrefs = numintrefs
    handleModal(_modalRef, (result: T) => fn(result))
  }

  async openClasesDetalleDocumento<T>(itemDetalle: DetalleDocumentosCab, tipdoc: number, fn: (data: T) => void) {
    const { MdClasesDetalleComponent } = await import('../features/md-clases-detalle/md-clases-detalle.component')
    const _modalRef = this.modalService.open(MdClasesDetalleComponent, configModal('md'))
    _modalRef.componentInstance.itemDetalle.set(itemDetalle)
    _modalRef.componentInstance.tipdoc.set(tipdoc)
    handleModal(_modalRef, (result: T) => fn(result))
  }

  async openCambioMasivoPrecios<T>(itemDetalle: DetalleDocumentosCab, idForm: string, fn: (data: T) => void) {
    const { MdCambioMasivoPrecioComponent } = await import('../features/md-cambio-masivo-precio/md-cambio-masivo-precio.component')
    const _modalRef = this.modalService.open(MdCambioMasivoPrecioComponent, configModal('md'))
    _modalRef.componentInstance.itemDetalle.set(itemDetalle);
    _modalRef.componentInstance.idForm.set(idForm);
    handleModal(_modalRef, (result: T) => fn(result))
  }

  async openSeguimientoDocumento(numint: number, tipoEstructura: number) {
    const { MdSeguimientoDocumentoComponent } = await import('../features/md-seguimiento-documento/md-seguimiento-documento.component')
    const _modal = this.modalService.open(MdSeguimientoDocumentoComponent, configModal())
    _modal.componentInstance.numint.set(numint)
    _modal.componentInstance.tipoEstructura.set(tipoEstructura)
  }

  async openDocumentoRelacionado<T>(detalle: DetalleDocumentosCab[], fn: (data: T) => void) {
    const { MdDocumentoRelacionadoComponent } = await import('../features/md-documento-relacionado/md-documento-relacionado.component')
    const _modalRef = this.modalService.open(MdDocumentoRelacionadoComponent, configModal())
    _modalRef.componentInstance.detalleOri.set(detalle)
    handleModal(_modalRef, (result: T) => fn(result))
  }

  async openDireccionManual<T>(ubigeo: string, direccionManual: any, desenv: string, fn: (data: T) => void) {
    const { MdRegisterUbigeoComponent } = await import('@archivos/shared/features/md-register-ubigeo/md-register-ubigeo.component')
    const _modalRef = this.modalService.open(MdRegisterUbigeoComponent, configModal('md'))
    _modalRef.componentInstance.hasDireccion.set(true)
    if (ubigeo) {
      _modalRef.componentInstance.isUpdate = true
      _modalRef.componentInstance.departamento.set(direccionManual?.departamento)
      _modalRef.componentInstance.provincia.set(direccionManual?.provincia)
      _modalRef.componentInstance.distrito.set(direccionManual?.distrito)
    }
    if (desenv) {
      _modalRef.componentInstance.direccion.set(desenv)
    }
    handleModal(_modalRef, (result: T) => fn(result))
  }

  async openAprobarDocumento(row: any, typeDocumento: TIPO_DOCUMENTO, emitirRefresh?: () => void) {
    const { MdAprobarDocumentoComponent } = await import('@shared/modals/comercial-logistica/features/md-aprobar-documento/md-aprobar-documento.component')
    const _modalRef = this.modalService.open(MdAprobarDocumentoComponent, configModal('lg'))
    _modalRef.componentInstance.rowSelected.set(row)
    _modalRef.componentInstance.typeDocumento.set(typeDocumento)
    _modalRef.componentInstance.emitirCerrar.subscribe(() => {
      _modalRef.close()
      emitirRefresh()
    })
    if (emitirRefresh) {
      _modalRef.componentInstance.emitirUpload.subscribe(() => {
        emitirRefresh()
      })
    }
  }

  async openActualizacionManual(docuemnto: DocumentoResponse) {
    const { MdActualizacionManualDatosComponent } = await import('../features/md-actualizacion-manual-datos/md-actualizacion-manual-datos.component')
    const _modalRef = this.modalService.open(MdActualizacionManualDatosComponent, configModal())
    _modalRef.componentInstance.sender.set(docuemnto)
  }

  async openBusquedaDocumentos(documentos: DocumentoResponse[], fn: (data: number) => void) {
    const { MdBuscarDocumentosComponent } = await import('../../../../layouts/features/md-buscar-documentos/md-buscar-documentos.component')
    const modalRef = this.modalService.open(MdBuscarDocumentosComponent, configModal())
    modalRef.componentInstance.list.set(documentos)
    handleModal(modalRef, (result: number) => fn(result))
  }
}