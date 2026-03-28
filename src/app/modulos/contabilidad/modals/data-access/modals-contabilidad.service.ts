import { inject, Injectable } from '@angular/core';
import { ChequeDetail } from '@contabilidad/configuracion/cheque/models/cheque.model';
import { CuentasPorLibros } from '@contabilidad/configuracion/cuentas-x-libro/models/cuentas-por-libros';
import { CabeceraMantenerAsiento, DetalleMantenerAsiento, MantenerAsientoRequest } from '@contabilidad/mantener-asiento/models/mantener-asiento-request';
import { MantenerAsientoResponse } from '@contabilidad/mantener-asiento/models/mantener-asiento-response';
import { IDetraccion } from '@contabilidad/registro-compras/models/detraccion.store.interface';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AlertErrorService, configModal, handleErrorsApi, handleModal, handleModalReturn } from 'ng-components-tsi';
import { RegistroFlujoCaja } from '../models/flujo-caja.model';
import { ConfigHelpRegistroCompras } from '@registro-compras/features/md-help-registro-compras/md-help-registro-compras.component';
import { MANTENIMIENTO, to } from 'shared-tsi';
import { AssignDua } from '../models/assign-dua.model';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { RegistroComprasGuiaResponse } from '@contabilidad/registro-compras/models/registro-compras-guia-response';
import { DocumentoRegistroCompras } from '@contabilidad/registro-compras/models/registro-compras-request';
import { ProvisionObligacionesRequest } from '@contabilidad/provision-obligaciones/models/provision-obligaciones.request';
import { FlujoCajaService } from '@configuracion/flujo-caja/data-access/flujo-caja.service';
import { firstValueFrom } from 'rxjs';
import { ExportaImportaUseCase } from '../features/md-exportar-importar-asiento/md-exportar-importar-asiento.component';
import { CajaChicaRequest } from '@contabilidad/caja-chica/models/caja-chica-request';

@Injectable({
  providedIn: 'root'
})
export class ModalsContabilidadService {

  private modalService = inject(NgbModal)
  private readonly alertError = inject(AlertErrorService)
  private readonly flujoCajaService = inject(FlujoCajaService)

  async openItemContabilidad(data: CabeceraMantenerAsiento, detalle: DetalleMantenerAsiento, fn: (data: DetalleMantenerAsiento[]) => void, usedDetalle?: DetalleMantenerAsiento[], ignoreRC?: boolean) {
    const { MdAddEditItemContabilidadComponent } = await import('../features/md-add-edit-item-contabilidad/md-add-edit-item-contabilidad.component')
    const _modalRef = this.modalService.open(
      MdAddEditItemContabilidadComponent, configModal()
    );
    const isEdit = !!detalle

    if (ignoreRC) {
      _modalRef.componentInstance.enabledReferenciaContable = false
    }

    _modalRef.componentInstance.isEdit.set(isEdit);
    _modalRef.componentInstance.usedDetalle = usedDetalle || [];
    if (isEdit) {
      _modalRef.componentInstance.sender = { ...detalle }
    } else {
      _modalRef.componentInstance.sender.periodo = data.periodo
      _modalRef.componentInstance.sender.mes = data.mes
      _modalRef.componentInstance.sender.fecha = data.femisi
      _modalRef.componentInstance.sender.fdocum = data.femisi
      _modalRef.componentInstance.sender.tcambio = data.tipcam
      _modalRef.componentInstance.sender.moneda = data.moneda
      _modalRef.componentInstance.sender.concep = data.concep
    }
    handleModal(_modalRef, (result: DetalleMantenerAsiento[]) => fn(result))
  }

  // SUBDIVIDIR ITEM CONTABILIDAD

  async openSubdividirItemContabilidad<T>(detalle:DetalleMantenerAsiento) {
    const { MdSubdividirItemContabilidadComponent } = await import('../features/md-subdividir-item-contabilidad/md-subdividir-item-contabilidad.component')
    const _modalRef = this.modalService.open( MdSubdividirItemContabilidadComponent, configModal());
    _modalRef.componentInstance.sender = { ...detalle }
    return handleModalReturn<T>(_modalRef)
  }

  async openReferenciaContabilidad<T>(simple: boolean = true, fn: (data: T) => void, data?: T, usedDetalle?: DetalleMantenerAsiento[]) {
    const { MdReferenciaContabilidadComponent } = await import('../features/md-referencia-contabilidad/md-referencia-contabilidad.component')
    const _modalRef = this.modalService.open(
      MdReferenciaContabilidadComponent, configModal()
    );
    _modalRef.componentInstance.usedDetalle = usedDetalle || [];
    _modalRef.componentInstance.isSimple.set(simple);
    const mejorando = { ...data, disabledSerie: false, disabledTdocum: false, disabledNumero: false, disabledFecha: false } as DetalleMantenerAsiento
    if (simple) _modalRef.componentInstance.sender = { ...mejorando };
    else {
      const masivo = { ...data } as DetalleMantenerAsiento
      _modalRef.componentInstance.senderAux = { ...masivo }
      _modalRef.componentInstance.sender.disabledTdocum = true
      _modalRef.componentInstance.sender.periodo = masivo.periodo
      _modalRef.componentInstance.sender.mes = masivo.mes
      _modalRef.componentInstance.sender.cuenta = masivo.cuenta
    }
    handleModal(_modalRef, (result: T) => fn(result))
  }

  async openExportarImportarAsiento<T>(data: CabeceraMantenerAsiento, usecase: ExportaImportaUseCase) {
    const { MdExportarImportarAsientoComponent } = await import('../features/md-exportar-importar-asiento/md-exportar-importar-asiento.component')
    const _modalRef = this.modalService.open(MdExportarImportarAsientoComponent, configModal('sm'));
    _modalRef.componentInstance.libro = data.libro
    _modalRef.componentInstance.periodo = data.periodo
    _modalRef.componentInstance.mes = data.mes
    _modalRef.componentInstance.usecase.set(usecase)
    return handleModalReturn<T>(_modalRef)
    // handleModal(_modalRef, (result: MantenerAsientoResponse) => fn(result))
  }

  // DECIDIR ENTRE EL RETURN Y EL VOID

  async openDetracción(data: IDetraccion, fn: (data: IDetraccion) => void, readonly: boolean = false) {
    const result = await this.openDetracciónWithReturn(data, readonly);
    if (result) fn(result);
  }

  async openDetracciónWithReturn(data: IDetraccion, readonly: boolean = false): Promise<IDetraccion | null> {
    const { MdAddEditDetraccionComponent } = await import('../features/md-add-edit-detraccion/md-add-edit-detraccion.component')
    const _modalRef = this.modalService.open(MdAddEditDetraccionComponent, configModal('sm'));
    const nuevaData = { ...data }
    nuevaData.tdetrac = data.tdetrac?.toString().padStart(3, '0')
    _modalRef.componentInstance.sender = nuevaData
    _modalRef.componentInstance.readonly = readonly
    return handleModalReturn<IDetraccion>(_modalRef)
  }

  async openDUA(data: AssignDua): Promise<any | null> {
    const { MdAsignarDuaComponent } = await import('../features/md-asignar-dua/md-asignar-dua.component')
    const _modalRef = this.modalService.open(MdAsignarDuaComponent, configModal('md'));
    const nuevaData = { ...data }
    _modalRef.componentInstance.sender = nuevaData
    return handleModalReturn<AssignDua>(_modalRef)
  }

  async openDetailRegistroCompras(numint: string) {
    const { MdDetailRegistroComprasComponent } = await import('../../registro-compras/features/md-detail-registro-compras/md-detail-registro-compras.component')
    const _modalRef = this.modalService.open(MdDetailRegistroComprasComponent, configModal());
    _modalRef.componentInstance.numint = numint
    handleModal(_modalRef, null)
  }

  async openSireRegistroCompras(planilla: string) {
    const { MdRegistroComprasSireSimpleComponent } = await import('../../registro-compras/features/md-registro-compras-sire-simple/md-registro-compras-sire-simple.component')
    const _modalRef = this.modalService.open(MdRegistroComprasSireSimpleComponent, configModal());
    _modalRef.componentInstance.planilla.set(planilla)
    handleModal(_modalRef, null)
  }

  async openValidaSireRegistroCompras(planilla: string) {
    const { MdRegistroComprasValidaSireComponent } = await import('../../registro-compras/features/md-registro-compras-valida-sire/md-registro-compras-valida-sire.component')
    const _modalRef = this.modalService.open(MdRegistroComprasValidaSireComponent, configModal());
    _modalRef.componentInstance.planilla.set(planilla)
    handleModal(_modalRef, null)
  }

  async openDetalleCheque(codban: number, fn: (data: ChequeDetail) => void) {
    const { MdHelpChequeComponent } = await import('../../configuracion/cheque/features/md-help-cheque/md-help-cheque.component')
    const _modalRef = this.modalService.open(MdHelpChequeComponent, configModal('lg'));
    _modalRef.componentInstance.codban.set(codban)
    handleModal(_modalRef, (result: ChequeDetail) => fn(result))
  }

  // CONCILIACION BANCARIA
  async openModalSaldoInicialBanco(lista: CuentasPorLibros[], cuenta:string, dcuenta:string) {
    const { MdSaldoInicialBancoComponent } = await import('../../conciliacion-bancaria/features/md-saldo-inicial-banco/md-saldo-inicial-banco.component')
    const _modalRef = this.modalService.open(MdSaldoInicialBancoComponent, configModal('lg'));
    _modalRef.componentInstance.cuentaList = lista
    _modalRef.componentInstance.sender.cuenta = cuenta ?? ''
    _modalRef.componentInstance.sender.dcuenta = dcuenta ?? ''
    _modalRef.componentInstance.sender.disabledCuenta = !!cuenta
    handleModal(_modalRef, null)
  }

  // UTILS CONFIGURACION
  async openModalSelectPeriodo(periodo: number, fn: (periodo: number) => void, descri?: string, title: string = 'Nuevo periodo contable', usecase: string = 'Sistema') {
    const { MdSelectPeriodoComponent } = await import('../features/md-select-periodo/md-select-periodo.component')
    const _modalRef = this.modalService.open(MdSelectPeriodoComponent, configModal('md'));
    _modalRef.componentInstance.title = title
    _modalRef.componentInstance.usecase = usecase
    _modalRef.componentInstance.descri.set(descri)
    _modalRef.componentInstance.periodo = periodo
    handleModal(_modalRef, (result: number) => fn(result))
  }

  // VINCULAR HERENCIA REGISTRO COMPRAS
  async openModalvincularHerenciaRegistroCompras(tipo: number, docume: number, documentoUsecase: TIPO_DOCUMENTO, data?: DocumentoRegistroCompras) {
    const { MdVincularHerenciaComponent } = await import('@contabilidad/registro-compras/features/md-vincular-herencia/md-vincular-herencia.component')
    const _modalRef = this.modalService.open(MdVincularHerenciaComponent, configModal('lg'));
    _modalRef.componentInstance.tipo = tipo
    _modalRef.componentInstance.docume.set(docume)
    _modalRef.componentInstance.documentoUsecase.set(documentoUsecase)
    _modalRef.componentInstance.dataCompras.set({ ...data })
    handleModal(_modalRef, null)
  }

  // VINCULAR HERENCIA REGISTRO COMPRAS - GUIAS
  async openModalvincularHerenciaGuia(codsuc: number, codpro: string, documentoUsecase: TIPO_DOCUMENTO) {
    const { MdVincularHerenciaGuiaComponent } = await import('@contabilidad/registro-compras/features/md-vincular-herencia-guia/md-vincular-herencia-guia.component')
    const _modalRef = this.modalService.open(MdVincularHerenciaGuiaComponent, configModal('lg'));
    _modalRef.componentInstance.documentoUsecase = documentoUsecase
    _modalRef.componentInstance.codsuc = codsuc
    _modalRef.componentInstance.codcli.set(codpro)
    return handleModalReturn<RegistroComprasGuiaResponse[]>(_modalRef)
  }

  // VINCULAR REGISTRO DE COMPRAS
  async openModalvincularRegistroCompras(tipcaja: number, doccaja: number, periodo: number, mes: number, fn: (result: boolean) => void) {
    const { MdVincularRegistroComprasComponent } = await import('@caja-chica/features/md-vincular-registro-compras/md-vincular-registro-compras.component')
    const _modalRef = this.modalService.open(MdVincularRegistroComprasComponent, configModal('lg'));
    _modalRef.componentInstance.tipcaja = tipcaja
    _modalRef.componentInstance.doccaja = doccaja
    _modalRef.componentInstance.sender.periodo = periodo
    _modalRef.componentInstance.sender.mes = mes
    handleModal(_modalRef, (result: boolean) => fn(result))
  }

  // VINCULAR REGISTRO DE COMPRAS
  async openModalHelpRegistroCompras<T>(config: ConfigHelpRegistroCompras) {
    const { MdHelpRegistroComprasComponent } = await import('@registro-compras/features/md-help-registro-compras/md-help-registro-compras.component')
    const _modalRef = this.modalService.open(MdHelpRegistroComprasComponent, configModal('lg'));
    _modalRef.componentInstance.tipcaja = config.tipcaja
    _modalRef.componentInstance.doccaja = config.doccaja
    _modalRef.componentInstance.sender.periodo = config.periodo
    _modalRef.componentInstance.sender.mes = config.mes
    _modalRef.componentInstance.sender.codcli = config.codpro
    _modalRef.componentInstance.sender.fhasta = config.fecha
    _modalRef.componentInstance.usedList = config.list || []
    _modalRef.componentInstance.usecase.set(config.usecase)
    return handleModalReturn<T>(_modalRef)
  }

  // GENERAR FLUJO DE CAJA
  async openModalGenerateFlujoCaja(fn: (result: boolean) => void, data?: MantenerAsientoRequest, planilla?: string, caja?: string) {
    const { MdGenerateFlujoCajaComponent } = await import('@contabilidad/modals/features/md-generate-flujo-caja/md-generate-flujo-caja.component')
    const _modalRef = this.modalService.open(MdGenerateFlujoCajaComponent, configModal('lg'));
    _modalRef.componentInstance.planilla = planilla
    _modalRef.componentInstance.data = data
    _modalRef.componentInstance.caja = caja
    handleModal(_modalRef, (result: boolean) => fn(result))
  }

  // HELP FLUJO DE CAJA
  async openModalHelpFlujoCaja(libro:string, periodo:number, mes:number, asiento:number) {

    const [error, result] = await to(firstValueFrom(this.flujoCajaService.findFlujoCajaByPlanilla(libro,periodo,mes,asiento)))
    if(error) {
      handleErrorsApi(error, this.alertError)
      return null
    }
    const { MdHelpFlujoCajaComponent } = await import('@contabilidad/modals/features/md-help-flujo-caja/md-help-flujo-caja.component')
    const _modalRef = this.modalService.open(MdHelpFlujoCajaComponent, configModal('lg'));
    _modalRef.componentInstance.dataList.set(result)
    return handleModalReturn(_modalRef)
  }

  // DIVIDIR MONTO FLUJO CAJA
  async openModalDividirMontoDinamico<T>(data: RegistroFlujoCaja, cantidad: number, moneda: string, fn: (result: T) => void) {
    const { MdDividirMontoComponent } = await import('@contabilidad/modals/features/md-dividir-monto/md-dividir-monto.component')
    const _modalRef = this.modalService.open(MdDividirMontoComponent, configModal('lg'));
    _modalRef.componentInstance.data = data
    _modalRef.componentInstance.cantidad = cantidad
    _modalRef.componentInstance.moneda = moneda
    handleModal(_modalRef, (result: T) => fn(result))
  }

  // DETALLE CAJA CHICA
  async openDetailCajaChica(numint: string) {
    const { MdDetailCajaChicaComponent } = await import('../../caja-chica/features/md-detail-caja-chica/md-detail-caja-chica.component')
    const _modalRef = this.modalService.open(MdDetailCajaChicaComponent, configModal());
    _modalRef.componentInstance.numint = numint
    handleModal(_modalRef, null)
  }

  async openContabilizarCajaChica(numint: string, data?:CajaChicaRequest) {
    const { MdContCajaChicaComponent } = await import('../../caja-chica/features/md-cont-caja-chica/md-cont-caja-chica.component')
    const _modalRef = this.modalService.open(MdContCajaChicaComponent, configModal());
    _modalRef.componentInstance.numint = numint
    _modalRef.componentInstance.data = data
    return handleModalReturn(_modalRef)
  }

  async openHelpCentroCosto<T>(used: string[] = [], fn: (result: T) => void) {
    const { MdHelpCentroCostoComponent } = await import('../../configuracion/centro-costo/features/md-help-centro-costo/md-help-centro-costo.component')
    const _modalRef = this.modalService.open(MdHelpCentroCostoComponent, configModal('lg'));
    _modalRef.componentInstance.used = used
    handleModal(_modalRef, (result: T) => fn(result))
  }

  // RETENCION
  async openContabilizarEditRetencion<T>(numint: number, usecase: MANTENIMIENTO, fn: (result: T) => void) {
    const { MdEditContabilizarRetencionComponent } = await import('@contabilidad/retencion/features/md-edit-contabilizar-retencion/md-edit-contabilizar-retencion.component')
    const _modalRef = this.modalService.open(MdEditContabilizarRetencionComponent, configModal());
    _modalRef.componentInstance.numint.set(numint)
    _modalRef.componentInstance.mode.set(usecase)
    handleModal(_modalRef, (result: T) => fn(result))
  }

  // APROBAR PROVISION OBLIGACIONES

  async aprobarProvisionObligaciones(row: ProvisionObligacionesRequest) {
    const { MdAprobarProvisionComponent } = await import('@contabilidad/provision-obligaciones/features/md-aprobar-provision/md-aprobar-provision.component')
    const _modal = this.modalService.open(MdAprobarProvisionComponent, configModal('lg'))
    _modal.componentInstance.sender.set(row)
    return handleModalReturn(_modal)
  }
}
