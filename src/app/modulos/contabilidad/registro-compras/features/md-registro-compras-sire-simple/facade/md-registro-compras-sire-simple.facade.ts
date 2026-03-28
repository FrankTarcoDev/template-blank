import { inject, Injectable, TemplateRef } from "@angular/core";
import { RegistroComprasSireService } from "@contabilidad/registro-compras/data-access/registro-compras-sire.service";
import { MdRegistroComprasSireSimpleStore } from "../store/md-registro-compras-sire-simple.store";
import { PlanCuentas } from "@archivos/plan-cuentas/models/plan-cuentas-model";
import { CentroCostoResponse } from "@contabilidad/configuracion/centro-costo/models/centro-costo-response.model";
import { formatPlanilla, to, validaArray } from "shared-tsi";
import { firstValueFrom } from "rxjs";
import { FormateadorService } from "ng-components-tsi";
import { RegistroComprasResponse } from "@contabilidad/registro-compras/models/registro-compras-response";
import { RegistroComprasService } from "@contabilidad/registro-compras/data-access/registro-compras.service";
import { DocumentoRegistroCompras } from "@contabilidad/registro-compras/models/registro-compras-request";
import { ModalsContabilidadService } from "@contabilidad/modals/data-access/modals-contabilidad.service";
import { IDetraccion } from "@contabilidad/registro-compras/models/detraccion.store.interface";
import { RecursosStore } from "../../register-registro-compras/store/recursos.store";

@Injectable()
export class MdRegistroComprasSireSimpleFacade {

    readonly service = inject(RegistroComprasSireService);
    readonly store = inject(MdRegistroComprasSireSimpleStore)
    readonly resources = inject(RecursosStore)
    readonly formateador = inject(FormateadorService)
    readonly serviceCompras = inject(RegistroComprasService)
    readonly modals = inject(ModalsContabilidadService)

    onCuenta(cuenta: PlanCuentas, id: string) {
        this.store.cuentaMap.update(current => {
            const next = new Map(current)
            next.set(id, cuenta)
            return next
        })
    }

    onCcosto(ccosto: CentroCostoResponse, id: string) {
        this.store.ccostoMap.update(map => {
            const next = new Map(map)
            next.set(id, ccosto)
            return next
        })
    }

    disabledCcosto(disabled: boolean, id: string) {

        if (disabled) return
        this.store.ccostoMap.update(map => {
            const next = new Map(map)
            next.delete(id)
            return next
        })
        this.store.setDisabledCcosto(id)
    }

    disabledCuenta(disabled: boolean, id: string) {
        if (disabled) return

        this.store.cuentaMap.update(map => {
            const next = new Map(map)
            next.delete(id)
            return next
        })

        this.store.setDisabledCuenta(id)
    }

    validate = () => this.store.validateList()

    setHeader(template: TemplateRef<any>) {
        this.store.setHeader(template)
    }

    setInit(planilla: string) {
        const { libro, periodo, mes } = formatPlanilla(planilla)
        this.store.setMainInfo(libro, periodo, mes)
    }

    openDetraccion(item: RegistroComprasResponse) {
        const { tident, dident, codpro, razon, periodo, mes, impdetrac, fdetrac, ddetrac, tdocum, importe, moneda, tipcam, tdetrac, clasBYS, clasTOperac } = item
        const sender: IDetraccion = {
            codpro, tident, dident, razonc: razon, periodo: `${periodo}${mes?.toString().padStart(2, '0')}`,
            impdetrac, fdetrac, ddetrac, tipcomp: tdocum, importe, moneda, tipcam, provadq: true, tdetrac, clasBYS, clasTOperac
        }
        this.modals.openDetracción(sender, (data) => this.store.setDetraccion(item, data))
    }

    async loadData() {
        const { libro, periodo, mes, limit, offset } = this.store
        const [error, result] = await to(firstValueFrom(this.service.findAllSire({ libro, periodo, mes, limit, offset })))
        if (error) return { ok: false, error }
        const processData = this.formateador.procesarLista(result, this.store.header())
        this.store.setData(processData)
        this.saveMap(processData)
        return { ok: true }
    }

    private buildIndex<T extends { codigo?: string, cuenta?: string }>(list: T[]): Map<string, T> {
        return new Map(list.map(item => [item.codigo ?? item.cuenta, item]))
    }

    private saveMap(lst: RegistroComprasResponse[]) {
        const cuentaIndex = this.buildIndex<PlanCuentas>(this.resources.lstCuentasGasto())
        const ccostoIndex = this.buildIndex<CentroCostoResponse>(this.resources.lstCentroCosto())
        for (const item of lst) {
            if (item.ctagasto) {
                const cuenta = cuentaIndex.get(item.ctagasto)
                if (cuenta) {
                    this.store.cuentaMap.update(map => {
                        if (map.has(item.idListTsi)) return map
                        const next = new Map(map)
                        next.set(item.idListTsi, cuenta)
                        return next
                    })
                }
            }
            if (item.ccosto) {
                const ccosto = ccostoIndex.get(item.ccosto)
                if (ccosto) {
                    this.store.ccostoMap.update(map => {
                        if (map.has(item.idListTsi)) return map
                        const next = new Map(map)
                        next.set(item.idListTsi, ccosto)
                        return next
                    })
                }
            }
        }
    }

    loadPaginado = async ({ offset, limit }: { offset: number; limit: number }): Promise<boolean> => {
        this.store.offset = offset
        this.store.limit = limit
        this.loadData()
        return true
    }

    async inactive(row: RegistroComprasResponse) {
        const { codpro, tdocum, nserie, numero } = row
        const [error, _] = await to(firstValueFrom(this.service.delete(codpro, tdocum, nserie, numero)))
        if (error) return { ok: false, error }
        await this.loadData()
        return { ok: true }
    }

    async save() {
        const items = this.store.getSelected()
        if (!validaArray(items)) return { ok: false, error: { error: 'No hay items seleccionados' } }
        this.store.cleanSelected()
        let count = 0
        for (const item of items) {
            const [error, _] = await to(firstValueFrom(this.serviceCompras.save({ documento: item as unknown as DocumentoRegistroCompras })))
            if (error) {
                if (count > 0) await this.loadData()
                return { ok: false, error }
            }
            count++
        }
        if (count > 0) await this.loadData()
        return { ok: true }
    }
}