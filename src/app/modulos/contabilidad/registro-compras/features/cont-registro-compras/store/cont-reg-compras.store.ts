import { computed, inject, Injectable, linkedSignal, signal } from "@angular/core";
import { RegistroComprasRequest } from "../../../models/registro-compras-request";
import { DetalleMantenerAsiento } from "@contabilidad/mantener-asiento/models/mantener-asiento-request";
import { CalcularTotales, SelectedRow } from "ng-components-tsi";
import { generarDataCalcularAsiento } from "@contabilidad/mantener-asiento/helper/generate-data-calcular";
import { SesionService } from "core-tsi";

@Injectable()
export class ContRegistroComprasStore {
    private sesion = inject(SesionService)

    data = signal<RegistroComprasRequest>({} as RegistroComprasRequest)
    detalle = linkedSignal(() => this.data()?.asiento?.detalle ?? [])
    haveData = computed(() => this.detalle().length > 0)
    count = computed(() => this.detalle().length ?? 0)
    totales = signal<CalcularTotales[]>([])

    selected = signal<SelectedRow<DetalleMantenerAsiento>[]>([])
    countSelected = computed(() => this.selected().length)

    monedaList = this.sesion.getMonedas()
    libroList = this.sesion.getValue('tLibros',[])

    setData(data: RegistroComprasRequest) {
        this.data.set(data)
    }

    setDetails(details: DetalleMantenerAsiento[]) {
        this.data.update(current => ({ ...current, asiento: { ...current.asiento, detalle: details } }))
    }

    crearDataCalcular(data?: CalcularTotales[]) {
        this.totales.set(generarDataCalcularAsiento(data))
    }

    removeDetails() {
        const items = new Set(this.selected().map(i => i.data.item))
        const filter = this.detalle().filter( it => !items.has(it.item))
        this.setDetails(filter)
        this.selected.set([])
    }

    mergeDetalle(items: DetalleMantenerAsiento[]) {
        const det = this.data()?.asiento?.detalle ?? []
        const deta = () => {
            const byItem = new Map(det.map(i => [i.item, i]))
            let counter = Math.max(0, ...byItem.keys())
            items.forEach(i => {
                if (i.item) {
                    byItem.set(i.item, { ...byItem.get(i.item), ...i })
                } else {
                    byItem.set(++counter, { ...i, item: counter })
                }
            })
            return [...byItem.values()]
        }
        this.setDetails(deta())
    }
}