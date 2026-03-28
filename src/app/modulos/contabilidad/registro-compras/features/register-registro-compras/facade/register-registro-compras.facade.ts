import { effect, inject, Injectable } from "@angular/core";
import { RegisterRegistroComprasStore } from "../store/register-registro-compras.store";
import { ClienteResponse } from "@archivos/cliente/mantenimiento/models/cliente-response.model";
import { PlanCuentas } from "@archivos/plan-cuentas/models/plan-cuentas-model";
import { CentroCostoResponse } from "@contabilidad/configuracion/centro-costo/models/centro-costo-response.model";
import { ModalsContabilidadService } from "@contabilidad/modals/data-access/modals-contabilidad.service";
import { cleanNumber, fechaActual, formatPlanilla, getFirstItem, MANTENIMIENTO, to, validaArray } from "shared-tsi";
import { AlertConfirmationService, handleResource, ToastService } from "ng-components-tsi";
import { blurFechaVenciHelper } from "@contabilidad/registro-compras/helper/fn-vencimiento";
import { sumarImportes, validateRegCompras } from "@contabilidad/registro-compras/helper/validacion-form";
import { formatCompr010 } from "@contabilidad/shared/utils/fn-format-compr010";
import { TipoCambioAutomaticoService } from "@archivos/tipo-cambio/data-access/tipo-cambio-automatico.service";
import { RecursosStore } from "../store/recursos.store";
import { DocumentoStore } from "../store/documento.store";
import { ContabilidadRegComprasStore } from "../store/contabilidad-reg-compras.store";
import { DetraccionStore } from "../store/detraccion.store";
import { ReferenciaContableStore } from "@contabilidad-shared/store/referencia-contable.store";
import { DocumentoOrigenStore } from "../store/documento-origen.store";
import { RegistroComprasService } from "@contabilidad/registro-compras/data-access/registro-compras.service";
import { firstValueFrom } from "rxjs";
import { mapToRegistroComprasMapper } from "@contabilidad/registro-compras/helper/mapToRegistroCompras";
import { TipoDocumentoService } from "@contabilidad/configuracion/tipo-documento/data-access/tipo-documento.service";
import { DocumentoRegistroCompras } from "@contabilidad/registro-compras/models/registro-compras-request";
import { createDay } from "@shared/utils/general/utils-mover-update";
import { mapToDetraccionStore } from "@contabilidad/registro-compras/helper/mapToDetraccionStore";
import { ModalsComercialLogisticaService } from "@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service";
import { OrdenCompraService } from "modulos/logistica/orden-compra/data-access/orden-compra.service";
import { mapOrdenCompraToRegistroCompras } from "@contabilidad/registro-compras/helper/mapOrdenCompraToRegistroCompras";
import { ClienteService } from "@archivos/cliente/mantenimiento/data-access/cliente.service";
import { ARCHIVOS_TYPE } from "@archivos/shared/utils/constantes-mantenimientos";
import { DEFECTOS_COMPRAS_PROVEEDOR } from "@archivos/proveedor/utils/constantes";
import { ProveedorRegistroCompras } from "@archivos/proveedor/models/proveedor-registro-compras";
import { SubcentroCostoService } from "@archivos/subcentro-costo/data-access/subcentro-costo.service";
import { SubcentroCostoResponse } from "@archivos/subcentro-costo/models/subcentro-costo-response.model";
import { TIPO_DOCUMENTO } from "@shared/utils/general/constantes";
import { mapGuiaInternaToRegistroCompras } from "@contabilidad/registro-compras/helper/mapGuiaInternaToRegistroCompras";
import { existeValues } from "@contabilidad/registro-compras/utils/statusClassFn";
import { messageErrorValida, messageErrorValidaSire } from "@contabilidad/registro-compras/helper/createMessageErrorValida";
import { extractYMD } from "@contabilidad/shared/utils/funciones";
import { mapToValidaSireRequest } from "@contabilidad/registro-compras/helper/mapToValidaSireRequest";
import { ValidaSireResponse } from "@contabilidad/registro-compras/models/valida-sire.response";
import { IaService } from "ia/data-access/ia.service";
import { ModalsArchivosService } from "@archivos/shared/data-access/modals-archivos.service";
import { STATUS_MODAL } from "@shared/utils/constantes-modal";
import { mapIAToRegistroCompras } from "@contabilidad/registro-compras/helper/mapIAToRegistroCompras";

@Injectable()
export class RegisterRegistroComprasFacade {
    private service = inject(RegistroComprasService)
    private service_cliente = inject(ClienteService)
    private service_subcco = inject(SubcentroCostoService)
    private service_ia = inject(IaService)

    private readonly service_ordcompra = inject(OrdenCompraService)
    readonly store = inject(RegisterRegistroComprasStore)
    readonly recursosStore = inject(RecursosStore)
    readonly documentoStore = inject(DocumentoStore)
    readonly contabilidadStore = inject(ContabilidadRegComprasStore)
    readonly detraccionStore = inject(DetraccionStore)
    readonly referenciaContableStore = inject(ReferenciaContableStore)
    readonly documentoOrigenStore = inject(DocumentoOrigenStore)

    private readonly modalsArchivos = inject(ModalsArchivosService)
    private readonly modalsLogistica = inject(ModalsComercialLogisticaService)
    private readonly modalsContabilidad = inject(ModalsContabilidadService)
    private readonly toast = inject(ToastService)
    private readonly alertConfirmationService = inject(AlertConfirmationService)
    private readonly tipoCambioService = inject(TipoCambioAutomaticoService)
    private readonly tdocumeService = inject(TipoDocumentoService)

    rxCuenta = handleResource(() => this.tdocumeService.findCuentaProveedor(this.documentoStore.tdocum(), this.store.sender().codpro, this.store.sender().moneda), this.documentoStore.tdocum)

    constructor() {
        effect(() => {
            const cuenta = this.rxCuenta.value();
            if (!cuenta) return;
            this.store.loadCuentaTdocume(cuenta)
        })
    }

    async loadClienteApi(codpro: string) {
        if (!codpro) return { ok: false }
        const [error, result] = await to(firstValueFrom(this.service_cliente.findClienteByCodigo(ARCHIVOS_TYPE.PROVEEDOR, codpro)))
        if (error) return { ok: false }
        return { ok: true, result }
    }

    async loadSubccostoApi(subcco: string) {
        if (!subcco) return { ok: false }
        const [error, result] = await to(firstValueFrom(this.service_subcco.findSubcentro(null, subcco)))
        if (error) return { ok: false }
        return { ok: true, result: getFirstItem<SubcentroCostoResponse>(result) }
    }

    loadCliente(p: ClienteResponse) {
        const { tident, dident, codcli, compr010s } = p
        this.detraccionStore.initLoad({ tident, dident, codpro: codcli, razonc: this.store.sender().razon }, this.store.sender().periodo, this.store.sender().mes)
        this.store.loadFromCliente(p)
        this.loadDefectos(compr010s)
    }

    async loadSubcentroCosto(subcco: string) {
        const response = await this.loadSubccostoApi(subcco)
        if (!response.ok) return
        this.contabilidadStore.setDefectoSubccosto(response.result)
    }

    private handlesDefectos = {
        [DEFECTOS_COMPRAS_PROVEEDOR.BIEN_SERVICIO]: (element: ProveedorRegistroCompras) => this.store.sender.update(current => ({ ...current, bienser: Number(element.valor) })),
        [DEFECTOS_COMPRAS_PROVEEDOR.MOTIVO]: (element: ProveedorRegistroCompras) => this.store.sender.update(current => ({ ...current, motivo: Number(element.valor) })),
        [DEFECTOS_COMPRAS_PROVEEDOR.REGIMEN]: (element: ProveedorRegistroCompras) => this.store.sender.update(current => ({ ...current, swafeccion: Number(element.valor) })),
        [DEFECTOS_COMPRAS_PROVEEDOR.CONCEPTO]: (element: ProveedorRegistroCompras) => this.store.sender.update(current => ({ ...current, concep: element.valor })),
        [DEFECTOS_COMPRAS_PROVEEDOR.MONEDA_REGISTRO_MANUAL]: (element: ProveedorRegistroCompras) => this.store.sender.update(current => ({ ...current, moneda: element.valor })),
        [DEFECTOS_COMPRAS_PROVEEDOR.CUENTA_GASTO]: (element: ProveedorRegistroCompras) => this.contabilidadStore.setDefectoCtaGasto(this.recursosStore.getCtagasto(element.valor) as string as PlanCuentas),
        [DEFECTOS_COMPRAS_PROVEEDOR.CENTRO_COSTO]: (element: ProveedorRegistroCompras) => this.contabilidadStore.setDefectoCcosto(this.recursosStore.getCcosto(element.valor)),
        [DEFECTOS_COMPRAS_PROVEEDOR.SUBCENTRO_COSTO]: async (element: ProveedorRegistroCompras) => this.loadSubcentroCosto(element.valor),
        [DEFECTOS_COMPRAS_PROVEEDOR.PROYECTO]: (element: ProveedorRegistroCompras) => this.contabilidadStore.setDefectoProyecto(this.recursosStore.getProyecto(element.valor)),
    }

    loadDefectos(data: any[]) {
        if (!validaArray(data)) return
        data.forEach(element => {
            const fnHandle = this.handlesDefectos[element.clase]
            if (fnHandle) fnHandle(element)
        })
    }

    async blurFechaEmision() {
        if (this.documentoStore.enabledDocori()) {
            this.store.changeFecha(this.store.sender().femisi, String(this.store.sender().tipcam))
            return
        }
        const femisi = this.store.sender().femisi
        const tipcam = await this.tipoCambioService.obtenerTipoCambioNormal(femisi, this.store.sender().moneda)
        this.store.changeFecha(femisi, tipcam)
    }

    blurDias() {
        this.store.blurDias(this.store.sender().dias)
    }

    blurFechaVenci = () => blurFechaVenciHelper(this.store.sender().fvenci, this.store.sender().femisi, this.store.sender, this.toast)

    async changeMoneda() {
        const mon = this.recursosStore.getMoneda(this.store.sender().moneda)
        if (!mon) return
        const moneda = this.store.sender().moneda
        if (this.store._lastMonedaCache == moneda) return
        const fecha = this.documentoStore.enabledDocori() ? this.documentoOrigenStore.data().femisi : this.store.sender().femisi
        const tipcam = await this.tipoCambioService.obtenerTipoCambioNormal(fecha, moneda)
        this.store.changeMoneda(moneda, tipcam)
        this.rxCuenta.reload()
    }

    blurChangeDocumento(factor?:number) { // SE AGREGO NUEVO PARAMETRO PARA CONTROLAR ENVIO DE LA IA, SINO TOMA EL DEFECTO
        const td = this.recursosStore.getDocumento(this.store.sender().tdocum)
        if (!td) return
        this.documentoStore.loadFromTDocumento(td)
        this.store.loadFromTDocumento(td, factor)
    }

    blurNumero() {
        const nuevo = this.documentoStore.blurNumero(this.store.sender().numero ?? '')
        this.store.blurNumero(nuevo)
    }

    private validateExiste(manual:boolean) {
        const { tdocum, nserie, numero, disabledProveedor } = this.store.sender()
        const fail = (message?: string) => manual ? { ok: false, message } : { ok: false }
        if (!disabledProveedor) return fail('El proveedor es obligatorio para validar')
        if (!tdocum) return fail('El Comprobante es obligatorio para validar')
        if (!numero) return fail('El Número es obligatorio para validar')

        if (!manual) {
            if (!nserie) return fail()
        }
        return { ok: true }
    }

    async existeRegCompra(manual: boolean) {
        const { codpro, tdocum, nserie, numero, tipo, docume } = this.store.sender()
        const valida = this.validateExiste(manual)
        if(!valida.ok) return valida

        const [error, _] = await to(firstValueFrom(this.service.findUniqueRegistro(codpro, tdocum, nserie, numero, tipo, docume)))
        if (error) {
            this.store.existeStatus.set(existeValues.INVALIDO)
            return { ok: false, message: error.error }
        }

        this.store.existeStatus.set(existeValues.VALIDO)
        return { ok: true, message: `El documento ${nserie ? nserie + ' -' : ''} ${numero} es valido para el registro` }
        
    }

    private validateExisteSire() {
        const { tdocum, nserie, numero, disabledProveedor, femisi, importe } = this.store.sender()
        const fail = (message?: string) => ({ ok: false, message })
        const fec = extractYMD(femisi)
        if (!disabledProveedor) return fail('El proveedor es obligatorio para validar')
        if (!nserie) return fail('La Serie es obligatoria para validar')
        if (!tdocum) return fail('El Comprobante es obligatorio para validar')
        if (!numero) return fail('El Número es obligatorio para validar')
        if (!femisi) return fail('La Fecha de emisión es obligatoria para validar')
        if (!fec) return fail('La Fecha de emisión es invalida')
        if (!cleanNumber(importe)) return fail('El Importe es obligatorio para validar')
        return { ok: true, message:null }
    }

    async existeRegCompraSire() {
        const { dident, tdocum, nserie, numero, femisi, importe } = this.store.sender()
        const valida = this.validateExisteSire()
        if(!valida.ok) return valida
        const [error,result] = await to(firstValueFrom(this.service.findExistsSire(mapToValidaSireRequest(dident, tdocum, nserie, cleanNumber(numero), femisi, cleanNumber(importe)))))
        if (error) {
            return { ok: false, message: `${error.error}` } 
        }
        const {data} = result as ValidaSireResponse

        if(data.estadoCp == '0') {
            return { ok: false, message: messageErrorValidaSire(nserie, numero, dident, femisi, cleanNumber(importe)) }
        }
        return { ok: true, message: `El documento ${nserie ? nserie + ' -' : ''} ${numero} existe en SUNAT` }
    }

    blurIgv() {
        const igv = this.documentoStore.getIgv(this.store.sender().factor)
        if (!igv) return
        this.store.addDecimal()
    }

    addImporte = () => {
        this.store.addDecimal()
    }

    addIgv = () => {
        this.store.addDecimal('igv')
    }

    addBase = () => {
        this.store.addDecimal('base')
    }

    addNoGravado = () => {
        this.store.addDecimal('nogravado')
    }

    addIsc = () => {
        this.store.addDecimal('isc')
    }

    addOtrosTributos = () => {
        this.store.addDecimal('otrtri')
    }

    addIcbper = () => {
        this.store.addDecimal('icbper')
    }

    openDetraccion() {
        const { tident, dident, codpro, razon, periodo, mes } = this.store.sender()
        this.detraccionStore.initLoad({ tident, dident, codpro, razonc: razon }, periodo, mes)
        const importe = cleanNumber(this.store.sender().importe)
        const moneda = this.store.sender().moneda ?? 'PEN'
        const tipcam = Number(this.store.sender().tipcam) ?? 1
        const tdocum = this.store.sender().tdocum ?? ''
        this.detraccionStore.setDataDocumento(importe, moneda, tipcam, tdocum)
        this.modalsContabilidad.openDetracción(this.detraccionStore._data(), (data) => this.detraccionStore.setData(data))
    }

    onCuenta(cuenta: PlanCuentas) {
        this.contabilidadStore.onCuenta(cuenta)
    }
    onCentroCosto(ccosto: CentroCostoResponse) {
        this.contabilidadStore.onCcosto(ccosto)
    }

    disabledCuenta(disabled: boolean) {
        this.contabilidadStore.disableCuenta(disabled)
    }

    disabledCcosto(disabled: boolean) {
        this.contabilidadStore.disabledCcosto(disabled)
    }

    async blurFemisiOri() {
        const femisi = this.documentoOrigenStore.data().femisi
        const tipcam = await this.tipoCambioService.obtenerTipoCambioNormal(femisi, this.store.sender().moneda)
        this.store.changeFecha(femisi, tipcam, true)
        this.documentoOrigenStore.setTipcam(tipcam)
    }

    async initRegistroCompras(context: string, codclir: string, codenv: number) {
        const { libro, periodo, mes } = formatPlanilla(context)
        const fecha = context ? createDay(periodo, +mes) : fechaActual
        const tipcam = await this.tipoCambioService.obtenerTipoCambioNormal(fecha, 'PEN')
        this.store.initFromStorage(fecha, tipcam, libro, periodo, +mes)
        this.documentoOrigenStore.initData(fecha, tipcam)
        await this.referenciaContableStore.setCliente(codclir, true)
        this.referenciaContableStore.setAditionalData(codenv, null)
    }

    async loadData(numint: string) {
        const { tipo, docu } = formatCompr010(numint)
        const [error, result] = await to(firstValueFrom(this.service.findByNumint(tipo, docu)))
        if (error) return { ok: false, error }
        await this.loadDataResult(result)
        return { ok: true, result }
    }

    async loadDataResult(result: DocumentoRegistroCompras) {
        this.store.sender.set(result)
        this.loadInitRecursos(result)
        this.store.addInitDecimal()
        this.loadInitContabilidad(result)
        this.documentoOrigenStore.loadData({ tdocum: result.tdocumori, serie: result.nserieori, numero: result.numeroori, femisi: result.femisiori, tipcam: Number(result.tipcam) })
        await this.referenciaContableStore.setCliente(this.store.sender().codclir, true)
        this.referenciaContableStore.setAditionalData(this.store.sender().codenv, this.store.sender().refere)
        this.detraccionStore.setData(mapToDetraccionStore(result))
    }

    private loadInitRecursos(result: DocumentoRegistroCompras) {
        const td = this.recursosStore.getDocumento(result.tdocum)
        this.documentoStore.setTdocum(td)
        this.documentoStore.setFactor(result.docfac)
    }

    private loadInitContabilidad(result: DocumentoRegistroCompras) {
        const { ctagasto, desctagasto, ccosto, desccosto, subccosto, dessubcco, proyec, desproyec, ctaalternativa, desctaalt } = result
        const ctaGasto = this.recursosStore.getCtagasto(this.store.sender().ctagasto)
        const ccostoObj = this.recursosStore.getCcosto(this.store.sender().ccosto)

        this.contabilidadStore.initData({ cuenta: ctagasto, descuenta: desctagasto, ccosto, desccosto, subcco: subccosto, dessubcco, proyec, desproyec, ctaalternativa, desctaalt })
        this.contabilidadStore.setCuenta(ctaGasto as string as PlanCuentas)
        this.contabilidadStore.setCcosto(ccostoObj)
    }

    async validar() {
        const validar = validateRegCompras(this.store.sender(), this.contabilidadStore.enableCcosto(),
            this.contabilidadStore.enableSubccosto(), this.contabilidadStore.enableProyecto(), this.contabilidadStore.sender(),
            this.store.enabledReferenciaContable, this.referenciaContableStore.sender(), this.documentoOrigenStore.data(), {}, this.toast)
        if (!validar) return false

        const validarImporte = await sumarImportes(
            this.store.sender().importe, this.store.sender().igv,
            this.store.sender().base, this.store.sender().nogravado,
            this.store.sender().isc, this.store.sender().otrtri,
            this.store.sender().icbper,
            this.alertConfirmationService)

        if (!validarImporte) return false
        return true
    }

    async save(usecase: MANTENIMIENTO = MANTENIMIENTO.REGISTRO, cajaID?: string) {
        const [error, result] = await to(this.saveApi(usecase, cajaID))
        if (error) {
            return { ok: false, error }
        }
        return { ok: true, result }
    }

    private saveApi(usecase: MANTENIMIENTO = MANTENIMIENTO.REGISTRO, cajaID: string) {
        const payload = mapToRegistroComprasMapper(this.store.sender(), this.detraccionStore.data(), this.contabilidadStore.sender(), this.referenciaContableStore.sender(), this.documentoOrigenStore.data(), cajaID)
        const api = usecase === MANTENIMIENTO.UPDATE ? this.service.update(payload) : this.service.save(payload, this.store.numintGui(), this.store.backupFile())
        return firstValueFrom(api)
    }

    updateMes() {
        const { periodo, mes } = this.store.sender()
        const nexYear = mes == 12
        const newPeriodo = nexYear ? periodo + 1 : periodo
        const newMes = nexYear ? 1 : mes + 1
        this.store.setPeriodoMes(newPeriodo, newMes)
        this.store.setShowUpdateMes(false)
    }

    async openOrdenCompra() {
        const { disabledProveedor, codpro, razon, moneda } = this.store.sender()
        return await this.modalsLogistica.openDocumentoPadreMejorado<{ numint: number, numints: string }>({ docref: TIPO_DOCUMENTO.ORDEN_COMPRA, codmon: moneda, codcli: codpro, descli: razon, disabledCliente: disabledProveedor, simple: true, onlyReturn: true, regcomMode: true })
    }

    async openGuiaInterna(usecase: TIPO_DOCUMENTO, codmot: number) {
        const { disabledProveedor, codpro, razon, moneda } = this.store.sender()
        return await this.modalsLogistica.openDocumentoPadreMejorado<{ numint: number, numints: string }>({ docref: usecase, codmot, codmon: moneda, codcli: codpro, descli: razon, disabledCliente: disabledProveedor, simple: true, onlyReturn: true, regcomMode: true })
    }

    async openVincularOrdenCompra() {
        const { tipo, docume } = this.store.sender()
        this.modalsContabilidad.openModalvincularHerenciaRegistroCompras(tipo, docume, TIPO_DOCUMENTO.ORDEN_COMPRA)
    }

    async loadOrdenCompra(numint: number) {
        const [error, result] = await to(firstValueFrom(this.service_ordcompra.findByNumint(numint)))
        if (error) return { ok: false, error }
        this.store.setNumintOC(numint)
        this.store.setData(mapOrdenCompraToRegistroCompras(result))
        this.store.addDecimal()
        const response = await this.loadClienteApi(this.store.sender().codpro)
        if (!response.ok) return { ok: false, error: 'Error al cargar el proveedor.' }
        this.loadCliente(response.result)
        this.blurChangeDocumento()
        // load referencia contable
        const refcon = result.referenciaContable
        if (!refcon) return { ok: true }
        await this.referenciaContableStore.setCliente(refcon.codcli, true)
        this.referenciaContableStore.setAditionalData(refcon.codenv, "")
        return { ok: true }
    }

    async openVincularGuia() {
        const { tipo, docume } = this.store.sender()
        this.modalsContabilidad.openModalvincularHerenciaRegistroCompras(tipo, docume, TIPO_DOCUMENTO.GUIA_INTERNA, this.store.sender())
    }

    async openVincularGuiaServicios() {
        const { tipo, docume } = this.store.sender()
        this.modalsContabilidad.openModalvincularHerenciaRegistroCompras(tipo, docume, TIPO_DOCUMENTO.GUIA_INTERNA_SERVICIOS, this.store.sender())
    }

    async loadGuiaInterna(numint: number) {
        const [error, result] = await to(firstValueFrom(this.service.findByGuiaInterna(numint)))
        if (error) return { ok: false, error }
        this.store.setNumintGui(numint)
        this.store.setData(mapGuiaInternaToRegistroCompras(result, this.store.sender()))
        this.store.addDecimal()
        this.blurChangeDocumento()
        await this.referenciaContableStore.setCliente(result.codclir, true)
        this.referenciaContableStore.setAditionalData(result.codenv, result.refere)
        return { ok: true, result }
    }

    async loadFile(file:File) {
        this.store.setFile(file)
        
        const responseFn = (status: number, message: string = 'Success', remove: boolean = false) => {
            if (remove) this.store.removeFile()
            return ({ status, message })
        }
        
        const [error, result] = await to<DocumentoRegistroCompras>(firstValueFrom(this.service_ia.importFileIA(file)))
        if(error) return responseFn(STATUS_MODAL.ERROR, 'Error al procesar el archivo, intente nuevamente.', true)
        const valida = await this.validaProveedor(result.dident, result.razon)
        if(!valida) return responseFn(STATUS_MODAL.ERROR, 'El proveedor del archivo no existe en el sistema y es obligatorio registrarlo.', true)
        this.initCompleteIA(valida, result)
        return responseFn(STATUS_MODAL.SUCCESS)
    }

    async validaProveedor (codpro:string, razon:string) {
        const response_cliente = await this.loadClienteApi(codpro)
        if(response_cliente.ok) return response_cliente.result
        const insert = await this.modalsArchivos.openFastRegisterCliente<ClienteResponse>(codpro, razon)
        if(!insert) return null
        return insert
    }

    initCompleteIA = async(data:ClienteResponse, ia: DocumentoRegistroCompras) => {
        this.store.setData(mapIAToRegistroCompras(data, ia))
        this.blurChangeDocumento(ia.factor)
        await this.blurFechaEmision()
        this.addImporte()
        this.addIsc()
        this.addOtrosTributos()
        this.addIcbper()
        this.disabledCuenta(false) // Para habilitar la cuenta y cargar la nueva cuenta de SCAN
        this.store.cuentaTrigger.set(ia.cuenta)
    }
}
