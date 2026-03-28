import { inject, Injectable } from "@angular/core";
import { CajaChicaService } from "@contabilidad/caja-chica/data-access/caja-chica.service";
import { formatCompr010 } from "@contabilidad/shared/utils/fn-format-compr010";
import { firstValueFrom } from "rxjs";
import { to, validaArray } from "shared-tsi";
import { RegisterCajaChicaStore } from "../../register-caja-chica/store/register-caja-chica.store";
import { mapToCajaChicaStore } from "@contabilidad/caja-chica/helper/mapToCajaChicaStore";
import { ContCajaChicaStore } from "../store/cont-caja-chica.store";
import { DetalleMantenerAsiento } from "@contabilidad/mantener-asiento/models/mantener-asiento-request";
import { ModalsContabilidadService } from "@contabilidad/modals/data-access/modals-contabilidad.service";
import { CajaChicaManagerService } from "@contabilidad/caja-chica/data-access/caja-chica-manager.service";
import { mapToCajaChica, mapToCajaChicaContabilidad } from "@contabilidad/caja-chica/helper/mapToCajaChica";
import { CajaChicaRequest } from "@contabilidad/caja-chica/models/caja-chica-request";

@Injectable()
export class ContCajaChicaFacade {

    private service = inject(CajaChicaService)
    private manager = inject(CajaChicaManagerService)
    private store = inject(RegisterCajaChicaStore)
    private det_store = inject(ContCajaChicaStore)
    private modals = inject(ModalsContabilidadService)

    async loadData(numint: string, data?: CajaChicaRequest) { // SI LLEGA DATA, ENTONCESN O BUSCAMOS, Y USAMOS LA DATA
        if (data) {
            this.store.setAllData(mapToCajaChicaStore(data))
            const header = data.cabecera
            return this.predeterminada(header.tipo, header.docume)
        }
        const { tipo, docu } = formatCompr010(numint)
        const [error, result] = await to(firstValueFrom(this.service.findByTipoAndDocume(tipo, docu)))
        if (error) return { ok: false, error }
        this.store.setAllData(mapToCajaChicaStore(result))
        return this.predeterminada(tipo, docu)
    }

    async predeterminada(tipo: number, docu: number) {
        const [error, result] = await to(firstValueFrom(this.service.generateDetail(tipo, docu)))
        if (error) return { ok: false, error }
        this.det_store.setDetails(result)
        return { ok: true, result }
    }

    initCalcular() {
        this.det_store.crearDataCalcular()
    }

    async loadCalculate() {
        const sender = mapToCajaChicaContabilidad(this.store.data(), this.det_store.detalle())
        const [error, result] = await to(firstValueFrom(this.manager.calculate(sender)))
        if (error) return { ok: false, error }
        const { totales } = result.asiento
        this.det_store.crearDataCalcular(totales)
        return { ok: true, result }
    }

    async loadContabilizar() {
        const sender = mapToCajaChicaContabilidad(this.store.data(), this.det_store.detalle())
        const [error, result] = await to(firstValueFrom(this.manager.contabilizar(sender)));
        if (error) return { ok: false, error }
        return { ok: true, result }
    }

    openItem(item: DetalleMantenerAsiento) {
        const sender = mapToCajaChicaContabilidad(this.store.data(), this.det_store.detalle())
        this.modals.openItemContabilidad(sender.asiento.cabecera, item, (data: DetalleMantenerAsiento[]) => this.det_store.mergeDetalle(data), null, true)
    }

    delete() {
        const items = this.det_store.getSelected()
        this.det_store.dropItems(items)
        this.det_store.cleanSelected()
    }
}