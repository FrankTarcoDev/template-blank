import { inject, Injectable, TemplateRef } from "@angular/core";
import { RetencionService } from "@contabilidad/retencion/data-access/retencion.service";
import { firstValueFrom } from "rxjs";
import { to } from "shared-tsi";
import { MdEditContabilizarRetencionStore } from "../store/md-edit-contabilizar-retencion.store";
import { RegisterRetencionResourcesStore } from "../../register-retencion/store/register-retencion-resources.store";
import { RetencionRequest } from "@contabilidad/retencion/models/retencion-request";
import { mapToRetencionStore } from "@contabilidad/retencion/helper/mapToRetencionStore";
import { TipoCambioAutomaticoService } from "@archivos/tipo-cambio/data-access/tipo-cambio-automatico.service";
import { FormateadorService } from "ng-components-tsi";
import { RegistroComprasRetencion } from "@contabilidad/registro-compras/models/registro-compras-response";
import { RetencionManagerService } from "@contabilidad/retencion/data-access/retencion-manager.service";
import { mapToRetencionRequest } from "@contabilidad/retencion/helper/mapToRetencionRequest";

@Injectable()
export class MdEditContabilizarRetencionFacade {

    private service = inject(RetencionService)
    private manager = inject(RetencionManagerService)
    private store = inject(MdEditContabilizarRetencionStore)
    private resources = inject(RegisterRetencionResourcesStore)
    private cambio = inject(TipoCambioAutomaticoService)
    private formateador = inject(FormateadorService)

    async getData(numint:number) {
        const [error, result] = await to(firstValueFrom(this.service.findById(numint)))
        if(error) return {ok:false, error}
        this.setStore(result)
        this.store.setCabecera(result.cabecera)
        this.store.setMonedaHeader(result.cabecera.moneda)
        this.store.setDetalle(this.formateador.procesarLista(result.detalle || [], this.store.tableHeader()))
        return {ok:true}
    }

    async blurFemisi () {
        const { femisi, moneda } = this.store.data()
        const tipcam = await this.cambio.obtenerTipoCambioNormal(femisi, moneda)
        this.store.setTipoCambio(tipcam)
    }

    setStore(data:RetencionRequest) {
        const {cabecera} = data
        const cuentaRet = this.resources.getCuenta(cabecera.cuentaret)
        const cuentaIgv = this.resources.getCuenta(cabecera.cuentaigv)
        const mapper = mapToRetencionStore(cabecera, cuentaRet, cuentaIgv)
        this.store.setStore(mapper)
    }

    setTemplate(input:TemplateRef<any>){
        this.store.setInputTable(input)
    }

    async removeItem(numint:number, item:number) {
        const [error, _result] = await to(firstValueFrom(this.service.deleteDetalle(numint, item)))
        if(error) return {ok:false, error}
        await this.getData(numint)
        return {ok:true}
    }

    async listResolver(data:RegistroComprasRetencion[]) {
        const { numint } = this.store.header()
        const detail = data.map(it => ({...it, pago: it.importe, pago01: it.impor01, pago02: it.impor02, serie: it.nserie, numint: numint}))
        const proposedDetails = [...this.store.detail(), ...detail]
        const mapper = mapToRetencionRequest(this.store.data(), this.resources.id_cia, proposedDetails)
        return this.saveDetail(mapper)
    }

    async blurPago(){
        const mapper = mapToRetencionRequest(this.store.data(), this.resources.id_cia, this.store.detail())
        return this.saveDetail(mapper)
    }

    async saveDetail(data:RetencionRequest) {
        const [ error, result ] = await to(firstValueFrom(this.manager.calculate(data)))
        if(error) return {ok:false, error}
        return this.save(result)
    }

    async save(data?:RetencionRequest) {
        const haveData = !!data
        const mapper = haveData ? data : mapToRetencionRequest(this.store.data(), this.resources.id_cia, this.store.detail())
        const [ error, _result ] = await to(firstValueFrom(this.service.update(mapper)))
        if(error) return {ok:false, error}
        if(haveData) this.store.setDetalle(this.formateador.procesarLista(data.detalle || [], this.store.tableHeader()))
        return {ok:true}
    }
}