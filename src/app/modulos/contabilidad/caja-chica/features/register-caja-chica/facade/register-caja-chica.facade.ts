import { inject, Injectable } from "@angular/core";
import { TipoCambioAutomaticoService } from "@archivos/tipo-cambio/data-access/tipo-cambio-automatico.service";
import { RegisterCajaChicaStore } from "../store/register-caja-chica.store";
import { MANTENIMIENTO, to, validarVacioAndNull } from "shared-tsi";
import { CajaChicaService } from "@contabilidad/caja-chica/data-access/caja-chica.service";
import { catchError, concatMap, firstValueFrom, from, lastValueFrom, of, toArray } from "rxjs";
import { mapToCajaChica } from "@contabilidad/caja-chica/helper/mapToCajaChica";
import { StorageService } from "core-tsi";
import { createDay } from "@shared/utils/general/utils-mover-update";
import { formatCompr010 } from "@contabilidad/shared/utils/fn-format-compr010";
import { mapToCajaChicaStore } from "@contabilidad/caja-chica/helper/mapToCajaChicaStore";
import { DetalleCajaChicaStore } from "../store/detalle-caja-chica.store";
import { CajaChicaManagerService } from "@contabilidad/caja-chica/data-access/caja-chica-manager.service";
import { createMessageAccount } from "@contabilidad/caja-chica/helper/createMessageAccount";
import { mapToAprobacionCajaChica } from "@contabilidad/caja-chica/helper/mapToAprobacionCajaChica";
import { ModalsContabilidadService } from "@contabilidad/modals/data-access/modals-contabilidad.service";
import { DetalleCajaChica } from "@contabilidad/caja-chica/models/caja-chica-request";
import { mapToVincularRegistroCompras } from "@contabilidad/caja-chica/helper/mapToVincularRegistroCompras";
import { ReferenciaContableStore } from "@contabilidad/shared/store/referencia-contable.store";
import { ImpresionesContabilidadService } from "@contabilidad/shared/data-access/impresiones-contabilidad.service";
import { ID_CAJA_CHICA } from "@contabilidad/caja-chica/utils/constantes";
import { ConfigHelpRegistroCompras, HELPCOMPRAS } from "@contabilidad/registro-compras/features/md-help-registro-compras/md-help-registro-compras.component";
import { STATUS_MODAL } from "@shared/utils/constantes-modal";
import { CajaChicaVinculaCompraRequest } from "@contabilidad/caja-chica/models/caja-chica-vincula-compra-request";
import { RegistroComprasResponse } from "@contabilidad/registro-compras/models/registro-compras-response";

@Injectable()
export class RegisterCajaChicaFacade {
    readonly impresionesContabilidad = inject(ImpresionesContabilidadService)

    readonly store = inject(RegisterCajaChicaStore)
    readonly det_store = inject(DetalleCajaChicaStore)
    readonly ref_store = inject(ReferenciaContableStore)
    readonly tcambio = inject(TipoCambioAutomaticoService)
    readonly modals = inject(ModalsContabilidadService)

    private service = inject(CajaChicaService)
    private manager = inject(CajaChicaManagerService)

    async init() {
        const filtro = StorageService.getFiltro()
        if (filtro.id !== ID_CAJA_CHICA) return
        const { libro, periodo, mes } = filtro.filtros
        const femisi = createDay(periodo, mes)
        const cambio = await this.tcambio.obtenerTipoCambioNormal(femisi, 'PEN')
        this.store.initData(femisi, cambio, libro, periodo, mes)
    }

    async loadBalance() {
        const { tipo, docume } = this.store.data()
        const [error, result] = await to(firstValueFrom(this.manager.getSaldo(tipo, docume)))
        if(error) return
        this.store.setSaldo(result)
    }

    async loadData(numint:string) {
        const { tipo, docu} = formatCompr010(numint)
        const [error, result] = await to(firstValueFrom(this.service.findByTipoAndDocume(tipo, docu)))
        if(error) return { ok:false, error}
        this.store.setAllData(mapToCajaChicaStore(result))
        this.det_store.setDetalle(result.detalle)
        const { cabecera } = result
        await this.ref_store.setCliente(cabecera.codclir, true)
        this.ref_store.setAditionalData(cabecera.codenv, null)

        this.loadBalance()
        return { ok:true, result }
    }

    blurFemisi = async () => {
        const {femisi, moneda} = this.store.data()
        const cambio = await this.tcambio.obtenerTipoCambioNormal(femisi, moneda)
        this.store.setCambio(cambio)
    }

    validacion () {
        const {codarea, disabledper} = this.store.data()
        const { disabledClienteRef, codenv } = this.ref_store.sender()
        if(!disabledper) return 'El campo Personal es obligatorio.';
        if(!validarVacioAndNull(codarea)) return 'Debe seleccionar un Area'
        if(this.store.enableRefConta){
            if(!disabledClienteRef) return 'El campo Interlocutor de la referencia contable es obligatorio.';
            if(!codenv) return 'El campo Sede de la referencia contable es obligatorio.';
        }
        return null
    }

    async save(usecase:MANTENIMIENTO = MANTENIMIENTO.REGISTRO) {
        const sender = mapToCajaChica(this.store.data(), this.ref_store.sender(), this.store.enableSolicitudUsecase)
        const api = usecase === MANTENIMIENTO.REGISTRO ? this.service.save(sender) : this.service.update(sender)
        const [error, result] = await to(firstValueFrom(api))
        if(error) return { ok:false, error}
        const { cabecera } = result
        this.store.setAfterSave(cabecera.docume, cabecera.asiento, cabecera.situac, cabecera.aprobado)
        return { ok:true, result }
    }

    async accountDetail () {
        const items = this.det_store.getSelected()
        let indexFallido = -1
        let itemFallido = null
        try {
            for (let i = 0; i < items.length; i++) {
            indexFallido = i;
            itemFallido = items[i];
            await firstValueFrom(this.manager.contabilizarDetalle(itemFallido));
            }
            return { ok: true };
        } catch (err: any) {
           return {ok: false, error: { error: createMessageAccount(indexFallido, itemFallido, err) } };
        } finally {
            this.loadData(`${this.store.data().tipo}-${this.store.data().docume}`);
        }
    }

    async approve(estado:string, message:string) {
        const { tipo, docume } = this.store.data()
        const sender = mapToAprobacionCajaChica(tipo, docume, estado, message)
        const [error, result] = await to(firstValueFrom(this.manager.aprobarDesaprobar(sender)))
        if(error) return { ok:false, error}
        this.store.setAprobado(estado)
        return { ok:true, result}
    }

    async openModalVincularRegistroCompras() {
        const { tipo, docume, periodo, mes } = this.store.data()
        const config: ConfigHelpRegistroCompras = { usecase: HELPCOMPRAS.CAJA_CHICA, periodo, mes, tipcaja: tipo, doccaja: docume }
        const modal = await this.modals.openModalHelpRegistroCompras<RegistroComprasResponse[]>(config)
        if(!modal) return { status: STATUS_MODAL.CANCELLED, message: 'Operación cancelada por el usuario' }
        const arrayCompras:CajaChicaVinculaCompraRequest[] = modal.map(reg => mapToVincularRegistroCompras(reg.tipo,reg.docume, tipo, docume))
        let errores: string[] = [];

        await lastValueFrom(
        from(arrayCompras).pipe(
            concatMap(item =>
                this.manager.vinculaCompras(item).pipe(
                catchError(err => {
                    errores.push(`Documento: <b>${item.tipo} - ${item.docume}</b><br>${err?.error ?? 'Ocurrió un error'}`);
                    return of(null);
                })
                )
            ),toArray())
        );

        const erroresLen = errores.length
        const arrayLen = arrayCompras.length
        if(erroresLen == arrayLen) return { status: STATUS_MODAL.ERROR, message: 'No se pudo vincular ningún documento'}
        this.reload()
        if(erroresLen > 0){
            return { status: STATUS_MODAL.ERROR, message: `Se vincularon ${arrayLen - erroresLen} documentos, pero ocurrieron errores con los siguientes registros:<br>${errores.join('<br>')}`}
        } 
        
        return { status: STATUS_MODAL.SUCCESS, message: `Se vincularon correctamente los ${arrayLen} documentos.`}
    }

    reload() {
        this.loadData(`${this.store.data().tipo}-${this.store.data().docume}`);
    }

    async desvincularRegistroCompras(item:DetalleCajaChica){
        const { tipo, docume, tipcaja, doccaja } = item
        const [error, _] = await to(firstValueFrom(this.manager.desvincularCompras(mapToVincularRegistroCompras(tipo, docume, tipcaja, doccaja))))
        if(error) return { ok:false, error}
        this.reload()
        return { ok:true}
    }

    printCajaRendicionPDF() {
        const { tipo, docume } = this.store.data()
        this.impresionesContabilidad.printCajaRendicionPDF(tipo,docume)
    }
}