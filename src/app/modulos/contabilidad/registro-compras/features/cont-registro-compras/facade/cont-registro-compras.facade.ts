import { inject, Injectable, signal } from "@angular/core";
import { CabeceraMantenerAsiento, DetalleMantenerAsiento } from "@contabilidad/mantener-asiento/models/mantener-asiento-request";
import { ModalsContabilidadService } from "@contabilidad/modals/data-access/modals-contabilidad.service";
import { RegistroComprasManagerService } from "@contabilidad/registro-compras/data-access/registro-compras-manager.service";
import { RegistroComprasService } from "@contabilidad/registro-compras/data-access/registro-compras.service";
import { ContRegistroComprasStore } from "@contabilidad/registro-compras/features/cont-registro-compras/store/cont-reg-compras.store";
import { mapToCabeceraMantenerAsiento } from "@contabilidad/registro-compras/helper/mapToCabeceraMantenerAsiento";
import { formatCompr010 } from "@contabilidad/shared/utils/fn-format-compr010";
import { reiniciarIndices } from "@shared/modulos/comercial-logistica/utils/funciones";
import { firstValueFrom } from "rxjs";
import { to, validaArray } from "shared-tsi";

@Injectable()
export class ContRegistroComprasFacade {
    private store = inject(ContRegistroComprasStore)
    private service = inject(RegistroComprasService)
    private manager = inject(RegistroComprasManagerService)
    private modalsContabilidad = inject(ModalsContabilidadService)

    numint = signal<string>(null)

    async loadData(numint: string) {
        const { tipo, docu } = formatCompr010(numint)
        const [error, result] = await to(firstValueFrom(this.service.findWithAsiento(tipo, docu)))
        if( error ) return {ok: false, error}

        if (validaArray(result.asiento.detalle)){
            this.store.setData(result)
            return {ok: true}
        }
        
        const [errorPre, predeterminada] = await to(firstValueFrom(this.service.generateDetail(tipo, docu)))
        if(errorPre) return {ok: false, error: errorPre}
        const newResult = { ...result, asiento: { ...result.asiento, detalle: predeterminada } }
        this.store.setData(newResult)
        return {ok: true}
    }

    async loadDetail(numint: string) {
        const { tipo, docu } = formatCompr010(numint)
        const predeterminada = await firstValueFrom(this.service.generateDetail(tipo, docu))
        this.store.setDetails(predeterminada)
    }

    initCalcular() {
        this.store.crearDataCalcular()
    }

    async loadCalculate() {
        const [error,result] = await to(firstValueFrom(this.manager.calculate(this.store.data())))
        if(error) return { ok:false, error}
        const { totales } = result.asiento
        this.store.crearDataCalcular(totales)
        return { ok:true, result}
    }

    async loadContabilizar() {
        const [error, result] = await to(firstValueFrom(this.manager.contabilizar(this.store.data())));
        if(error) return { ok:false, error}
        return { ok:true, result}
    }

    openItem(item?:DetalleMantenerAsiento) {
        const { periodo, mes, femisi, moneda, concep, tipcam } = this.store.data()?.documento
        const map = mapToCabeceraMantenerAsiento(periodo, mes, femisi, moneda, concep, tipcam)
        this.modalsContabilidad.openItemContabilidad(map, item, (data: DetalleMantenerAsiento[]) => this.store.mergeDetalle(data) )
    }

    async openSubdividirItem(item:DetalleMantenerAsiento) {
        const modal = await this.modalsContabilidad.openSubdividirItemContabilidad<DetalleMantenerAsiento[]>(item)
        if(!modal) return
        this.procesarDataDividida(modal, item)
    }

    procesarDataDividida(data: DetalleMantenerAsiento[], currentItem: DetalleMantenerAsiento) {
        if(!validaArray(data)) return
        const detalle = [...this.store.detalle()]
        const index = detalle.findIndex(i => i.item == currentItem.item)
        if(index == -1) return
        const [first, ...rest] = data
        detalle.splice(index, 1, first)
        const exclude = rest.map(item => {
            const { idListTsi, ...resto } = item
            return resto
        })
        detalle.push(...exclude)
        reiniciarIndices(detalle,'item')
        this.store.setDetails(detalle)
    }

    removeItems() {
        this.store.removeDetails()
    }

}