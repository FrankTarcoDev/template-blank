import { inject, Injectable } from "@angular/core";
import { TipoCambioAutomaticoService } from "@archivos/tipo-cambio/data-access/tipo-cambio-automatico.service";
import { FACTORES, fechaActual, to } from "shared-tsi";
import { RegisterRetencionStore } from "../store/register-retencion.store";
import { RegisterRetencionResourcesStore } from "../store/register-retencion-resources.store";
import { SesionService } from "core-tsi";
import { mapToRetencionRequest } from "@contabilidad/retencion/helper/mapToRetencionRequest";
import { firstValueFrom } from "rxjs";
import { RetencionService } from "@contabilidad/retencion/data-access/retencion.service";

@Injectable()
export class RegisterRetencionFacade {
    private service = inject(RetencionService)
    private cambio = inject(TipoCambioAutomaticoService)
    private readonly store = inject(RegisterRetencionStore)
    private readonly resourcesStore = inject(RegisterRetencionResourcesStore)
    private readonly sesion = inject(SesionService)

    private id_cia = this.sesion.getIdCia()

    async init(context:string, modeExtemporanea:boolean) {
        const cuentaret = this.sesion.getFactorByKey(FACTORES.cuentaDeRetencionPorDefecto.key)
        const cuentaigv = this.sesion.getFactorByKey(FACTORES.cuentaIGVDeRetencionPorDefecto.key)
        const femisi = fechaActual
        const tipcam = await this.cambio.obtenerTipoCambioNormal(femisi, 'PEN')
        const serie = this.resourcesStore.defaultSerie(modeExtemporanea)
        const cuentaRet = this.resourcesStore.getCuenta(cuentaret)
        const cuentaIgv = this.resourcesStore.getCuenta(cuentaigv)
        this.store.setInitData(context,serie, femisi, tipcam)
        this.store.setCuentaRet(cuentaRet)
        this.store.setCuentaIgv(cuentaIgv)
    }

    async blurFemisi () {
        const { femisi, moneda } = this.store.data()
        const tipcam = await this.cambio.obtenerTipoCambioNormal(femisi, moneda)
        this.store.setTipoCambio(tipcam)
    }

    validar(extemporaneaMode: boolean) {
        const { disabledProveedor, serie } = this.store.data()
        if(!serie) return 'La serie es obligatoria'
        if(!this.resourcesStore.validaSerie(serie, extemporaneaMode)) return 'La serie no es válida'
        if(!disabledProveedor) return 'Es obligatorio seleccionar un proveedor'
        return null
    }

    async save(extemporaneaMode: boolean) {
        const send = mapToRetencionRequest(this.store.data(), this.id_cia, null, extemporaneaMode)
        const [error, _result] = await to(firstValueFrom(this.service.save(send)))
        if(error) return {ok:false, error}
        return {ok:true}
    }
}