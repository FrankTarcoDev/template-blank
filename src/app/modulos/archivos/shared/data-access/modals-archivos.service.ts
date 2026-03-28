import { inject, Injectable } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuditoriaService } from './auditoria.service';
import { MANTENIMIENTO, validaArray } from 'shared-tsi';
import { AlertErrorService, configModal, handleErrorsApi, handleModal, handleModalReturn, ToastService } from 'ng-components-tsi';
import { ARCHIVOS_TYPE } from '../utils/constantes-mantenimientos';
import { Clase } from '@archivos/cliente/mantenimiento/models/cliente-response.model';
import { UbigeoResponse } from '../models/ubigeo-response';
import { PlanCuentas } from '@archivos/plan-cuentas/models/plan-cuentas-model';
import { TProyectos } from '@contabilidad/configuracion/proyectos/models/TProyectos.model';
import { Contacto } from '@archivos/contacto/models/contacto.model';
import { AuditoriaTypes } from '../models/auditoria-type';
import { Auditoria } from '../models/auditoria.model';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class ModalsArchivosService {

  private auditoriaService = inject(AuditoriaService)

  private readonly modalService = inject(NgbModal)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  mapAuditoriaApi = {
    [AuditoriaTypes.TIPO_CAMBIO]: (_, row) =>
      this.auditoriaService.getAuditoriaTipoCambio(row?.fecha, row?.moneda),

    [AuditoriaTypes.ARTICULO]: (_, row) =>
      this.auditoriaService.getAuditoriaArticulo(row?.tipinv, row?.codart),

    [AuditoriaTypes.PROVEEDOR]: (type, row) =>
      this.auditoriaService.getAuditoriaCliente(type, row?.codpro),

    [AuditoriaTypes.CLIENTE]: (type, row) =>
      this.auditoriaService.getAuditoriaCliente(type, row?.codcli),

    [AuditoriaTypes.TRANSPORTISTA]: (_, row) =>
      this.auditoriaService.getAuditoriaTransportista(row?.codtra),

    [AuditoriaTypes.PLAN_CUENTAS]: (_, row) =>
      this.auditoriaService.getAuditoriaPlanCuentas(row?.cuenta),

    [AuditoriaTypes.CONTACTO]: (_, row) =>
      this.auditoriaService.getAuditoriaContacto(row?.codcont),

    [AuditoriaTypes.OPERACIONES]: (_, row) =>
      this.auditoriaService.getAuditoriaConfiguracion({ tipo: AuditoriaTypes.OPERACIONES, codigo: row?.codban }),

    [AuditoriaTypes.PERIODO_CONTABLE]: (_, row) =>
      this.auditoriaService.getAuditoriaConfiguracion({ tipo: AuditoriaTypes.PERIODO_CONTABLE, sistema: row?.sistema, periodo: row?.periodo }),

    [AuditoriaTypes.TIPO_ANALITICA]: (_, row) =>
      this.auditoriaService.getAuditoriaConfiguracion({ tipo: AuditoriaTypes.TIPO_ANALITICA, codigo: row?.codtana }),

    [AuditoriaTypes.PROYECTOS]: (_, row) =>
      this.auditoriaService.getAuditoriaConfiguracion({ tipo: AuditoriaTypes.PROYECTOS, codigo: row?.codigo }),

    [AuditoriaTypes.CENTRO_COSTOS]: (_, row) =>
      this.auditoriaService.getAuditoriaConfiguracion({ tipo: AuditoriaTypes.CENTRO_COSTOS, codigo: row?.codigo }),

    [AuditoriaTypes.LIBROS_CONTABLES]: (_, row) =>
      this.auditoriaService.getAuditoriaConfiguracion({ tipo: AuditoriaTypes.LIBROS_CONTABLES, codigo: row?.codlib }),

    [AuditoriaTypes.LIBRO_DETALLE]: (_, row) =>
      this.auditoriaService.getAuditoriaConfiguracion({ tipo: AuditoriaTypes.LIBRO_DETALLE, codigo: row?.codlib, periodo: row?.periodo, mes: row?.mes }),

    [AuditoriaTypes.CUENTAS_LIBROS]: (_, row) =>
      this.auditoriaService.getAuditoriaConfiguracion({ tipo: AuditoriaTypes.CUENTAS_LIBROS, codigo: row?.cuenta, motivo: row?.motivo }),

    [AuditoriaTypes.TIPOS_DOCUMENTO]: (_, row) =>
      this.auditoriaService.getAuditoriaConfiguracion({ tipo: AuditoriaTypes.TIPOS_DOCUMENTO, codigo: row?.codigo }),

    [AuditoriaTypes.MOTIVO_DESTINO]: (_, row) =>
      this.auditoriaService.getAuditoriaConfiguracion({ tipo: AuditoriaTypes.MOTIVO_DESTINO, codigo: row?.codigo }),

    [AuditoriaTypes.CHEQUES]: (_, row) =>
      this.auditoriaService.getAuditoriaConfiguracion({ tipo: AuditoriaTypes.CHEQUES, codigo: row?.codban }),

    [AuditoriaTypes.UBICACION]: (_, row) =>
      this.auditoriaService.getAuditoriaConfiguracion({ tipo: AuditoriaTypes.UBICACION, codigo: row?.codubi }),

    [AuditoriaTypes.CIERRE_CONTABLE_CAB]: (_, row) =>
      this.auditoriaService.getAuditoriaConfiguracion({ tipo: AuditoriaTypes.CIERRE_CONTABLE_CAB, codigo: row?.orden })
  }

  private ubigeoKeys = ['14', '15', '16']

  async openAuditoria(type: AuditoriaTypes, row?: any) {
    const { MdAuditoriaComponent } = await import('@archivos/shared/features/md-auditoria/md-auditoria.component')
    try {
      let result: Auditoria[] = []
      result = await this.mapAuditoriaApi[type](type, row)

      if (!validaArray(result)) {
        this.toast.error('Error', 'No se encontrarón registros de auditoría.')
        return
      }

      const ordenMap = {
        [AuditoriaTypes.TIPO_CAMBIO]: 1,
        [AuditoriaTypes.ARTICULO]: 2,
        [AuditoriaTypes.PROVEEDOR]: 3,
        [AuditoriaTypes.CLIENTE]: 4,
        [AuditoriaTypes.TRANSPORTISTA]: 5,
        [AuditoriaTypes.PLAN_CUENTAS]: 6,
        [AuditoriaTypes.CONTACTO]: 8
      }

      let glosario = null
      try {
        glosario = await firstValueFrom(this.auditoriaService.findGLosarioById(ordenMap[type]))
      } catch (error) { }

      const _modalRef = this.modalService.open(MdAuditoriaComponent, configModal('lg'))
      _modalRef.componentInstance.type = type
      _modalRef.componentInstance.data = result
      _modalRef.componentInstance.isCodigo = this.isCodigoRow(type, row)
      _modalRef.componentInstance.dataRow = row
      _modalRef.componentInstance.glosario = glosario

    } catch (err) { handleErrorsApi(err, this.alertErrorService) }
  }

  isCodigoRow(type: AuditoriaTypes, row: any) {
    const keyMap = {
      [AuditoriaTypes.PERIODO_CONTABLE]: ['sistema','periodo'],
      [AuditoriaTypes.LIBRO_DETALLE]: ['codlib', 'periodo', 'mes'],
      [AuditoriaTypes.CUENTAS_LIBROS]: ['cuenta', 'motivo']
    }
    const keys = keyMap[type]
    return keys ? keys.every(k => row?.[k] != null) : !!row
  }

  async openConsultaArticulo(codart?: string, tipinv?: number) {
    const { MdConsultaArticuloComponent } = await import('@archivos/articulo/mantenimiento/features/md-consulta-articulo/md-consulta-articulo.component')
    const _modalRef = this.modalService.open(MdConsultaArticuloComponent, configModal())
    if (codart && tipinv) {
      _modalRef.componentInstance.sender.set({ codart, tipinv })
    } else {
      _modalRef.componentInstance.isDefectoSingal.set(true)
    }
  }

  async openConsultaCliente(codcli?: string, usecase: MANTENIMIENTO = MANTENIMIENTO.CONSULTA) {

    const { MdConsultaClienteComponent } = await import('@cliente/mantenimiento/features/md-consulta-cliente/md-consulta-cliente.component');

    const _modalRef = this.modalService.open(MdConsultaClienteComponent, configModal())
    if (codcli) {
      _modalRef.componentInstance.clienteSignal.set(codcli)
      _modalRef.componentInstance.disabledCliente = true
      _modalRef.componentInstance.isUpdate.set(usecase == MANTENIMIENTO.UPDATE)
      _modalRef.componentInstance.disabledConsulta = usecase == MANTENIMIENTO.CONSULTA
    }
  }

  async openConsultaProveedor(codpro?: string, usecase: MANTENIMIENTO = MANTENIMIENTO.CONSULTA) {
    const { MdConsultaProveedorComponent } = await import('@archivos/proveedor/features/md-consulta-proveedor/md-consulta-proveedor.component');

    const _modalRef = this.modalService.open(MdConsultaProveedorComponent, configModal())
    if (codpro) {
      _modalRef.componentInstance.clienteSignal.set(codpro)
      _modalRef.componentInstance.disabledCliente = true
      _modalRef.componentInstance.isUpdate.set(usecase == MANTENIMIENTO.UPDATE)
      _modalRef.componentInstance.disabledConsulta = usecase == MANTENIMIENTO.CONSULTA
    }
  }

  async openFastRegisterCliente<T>(codigo:string, razonc:string) {
    const { MdFastRegisterClienteComponent } = await import('../features/md-fast-register-cliente/md-fast-register-cliente.component')
    const _modalRef = this.modalService.open(MdFastRegisterClienteComponent, { size:'sm', backdrop: 'static' , keyboard: false, centered: true})
    _modalRef.componentInstance.codigo = codigo
    _modalRef.componentInstance.razonc = razonc
    return handleModalReturn<T>(_modalRef)
  }


  async openMantenimientoArticulo() {

    const { MdMantenimientoArticuloComponent } = await import('@articulo/mantenimiento/features/md-mantenimiento-articulo/md-mantenimiento-articulo.component')

    this.modalService.open(MdMantenimientoArticuloComponent, configModal())
  }

  async openMantenimientoCliente() {

    const { MdMantenimientoClienteComponent } = await import('@cliente/mantenimiento/features/md-mantenimiento-cliente/md-mantenimiento-cliente.component')

    const _modalRef = this.modalService.open(MdMantenimientoClienteComponent, configModal())
    _modalRef.componentInstance.mantenimientoSignal.set(ARCHIVOS_TYPE.CLIENTE)
  }

  async openMantenimientoProveedor() {

    const { MdMantenimientoClienteComponent } = await import('@cliente/mantenimiento/features/md-mantenimiento-cliente/md-mantenimiento-cliente.component')

    const _modalRef = this.modalService.open(MdMantenimientoClienteComponent, configModal())
    _modalRef.componentInstance.mantenimientoSignal.set(ARCHIVOS_TYPE.PROVEEDOR)
  }

  async openMantenimientoTransportista() {

    const { MdMantenimientoTransportistaComponent } = await import('@archivos/transportista/features/md-mantenimiento-transportista/md-mantenimiento-transportista.component')

    this.modalService.open(MdMantenimientoTransportistaComponent, configModal())
  }

  async openMantenimientoPlanCuentas() {

    const { MdMantenimientoPlanCuentasComponent } = await import('@archivos/plan-cuentas/features/md-mantenimiento-plan-cuentas/md-mantenimiento-plan-cuentas.component')

    this.modalService.open(MdMantenimientoPlanCuentasComponent, configModal())
  }

  async openHelpPlanCuentas(fn: (data: PlanCuentas[]) => void, usedcuentas: string[] = [], moneda?: string, imputable?: boolean, balance?: string, proyects?: TProyectos[], unique?: boolean, cuenta?: string) {
    const { MdHelpPlanCuentasComponent } = await import('@archivos/plan-cuentas/features/md-help-plan-cuentas/md-help-plan-cuentas.component')
    const _modalRef = this.modalService.open(MdHelpPlanCuentasComponent, configModal('lg'))
    _modalRef.componentInstance.ussed = usedcuentas
    _modalRef.componentInstance.moneda = moneda
    _modalRef.componentInstance.imputable = imputable
    _modalRef.componentInstance.balance = balance
    _modalRef.componentInstance.proyectos.set(proyects || [])
    _modalRef.componentInstance.unique.set(unique || false)
    _modalRef.componentInstance.cuenta = cuenta
    _modalRef.componentInstance.triggerAutosearch.set(!!cuenta)
    handleModal(_modalRef, (result: PlanCuentas[]) => fn(result))
  }

  async openMantenimientoSubcentroCosto() {

    const { MdMantenimientoSubcentroCostoComponent } = await import('@archivos/subcentro-costo/features/md-mantenimiento-subcentro-costo/md-mantenimiento-subcentro-costo.component')

    this.modalService.open(MdMantenimientoSubcentroCostoComponent, configModal())
  }

  async openMantenimientoTipoCambio() {

    const { MdMantenimientoTipoCambioComponent } = await import('../../tipo-cambio/features/md-mantenimiento-tipo-cambio/md-mantenimiento-tipo-cambio.component')

    this.modalService.open(MdMantenimientoTipoCambioComponent, configModal())
  }

  async openMantenimientoContacto() {
    const { MdMantenimientoContactoComponent } = await import('../../contacto/features/md-mantenimiento-contacto/md-mantenimiento-contacto.component')
    this.modalService.open(MdMantenimientoContactoComponent, configModal())
  }

  async openVinculaContactos(used: Contacto[], fn: (data: Contacto) => void) {
    const { MdVinculaContactoComponent } = await import('@contacto/features/md-vincula-contacto/md-vincula-contacto.component')
    const _modalRef = this.modalService.open(MdVinculaContactoComponent, configModal('md'))
    _modalRef.componentInstance.usedContactos = new Set(used.map(c => c.codcont))
    handleModal(_modalRef, (result: Contacto) => fn(result))
  }

  async openModalClases(usecase: ARCHIVOS_TYPE, list: any[], tipcli: string, tipinv: number, fn: (data: any) => void, data?: any, ignoreUbigeo: boolean = false) {
    const { MdRegisterClasesComponent } = await import('@archivos/shared/features/md-register-clases/md-register-clases.component')
    let clases: string[] = list.map(item => item.clase?.toString())
    clases = ignoreUbigeo ? [...clases, ...this.ubigeoKeys] : clases
    const modalRef = this.modalService.open(MdRegisterClasesComponent, configModal('md'))
    modalRef.componentInstance.type = usecase
    modalRef.componentInstance.tipcli = tipcli
    modalRef.componentInstance.tipinv = tipinv
    modalRef.componentInstance.clasesList = clases
    if (data) {
      modalRef.componentInstance.isUpdate = true
      modalRef.componentInstance.sender.clase = data.clase
      modalRef.componentInstance.clase.set(data.clase)
      modalRef.componentInstance.sender.codigo = data.codigo
    }
    handleModal(modalRef, (result) => fn(result))
  }

  async openUbigeo(clases: any[], fn: (data: UbigeoResponse) => void, data?: Clase) {
    const { MdRegisterUbigeoComponent } = await import('@archivos/shared/features/md-register-ubigeo/md-register-ubigeo.component')
    const modalRef = this.modalService.open(MdRegisterUbigeoComponent, configModal('md'))
    if (data) {
      modalRef.componentInstance.isUpdate = true
      const departamento = clases.find(x => x.clase == 14).codigo || null
      const provincia = clases.find(x => x.clase == 15).codigo || null
      const distrito = clases.find(x => x.clase == 16).codigo || null
      modalRef.componentInstance.departamento.set(departamento)
      modalRef.componentInstance.provincia.set(provincia)
      modalRef.componentInstance.distrito.set(distrito)
    }
    handleModal(modalRef, (result: UbigeoResponse) => fn(result))
  }
}