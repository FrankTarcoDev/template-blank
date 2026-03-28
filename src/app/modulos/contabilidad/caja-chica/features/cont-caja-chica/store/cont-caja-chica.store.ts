import { computed, Injectable, signal } from "@angular/core";
import { datatableContabilizarCaja } from "@contabilidad/caja-chica/utils/datatable-contabilizar-caja";
import { generarDataCalcularAsiento } from "@contabilidad/mantener-asiento/helper/generate-data-calcular";
import { DetalleMantenerAsiento } from "@contabilidad/mantener-asiento/models/mantener-asiento-request";
import { reiniciarIndices } from "@shared/modulos/comercial-logistica/utils/funciones";
import { CalcularTotales, SelectedRow } from "ng-components-tsi";
import { validaArray } from "shared-tsi";

@Injectable()
export class ContCajaChicaStore {

    detalle = signal<DetalleMantenerAsiento[]>([])
    haveData = computed(() => validaArray(this.detalle()))
    count = computed(() => this.detalle().length ?? 0)
    totales = signal<CalcularTotales[]>([])

    tableHeader = datatableContabilizarCaja

    selectedItems = signal<SelectedRow<DetalleMantenerAsiento>[]>([])
    countSelected = computed(() => this.selectedItems().length ?? 0)

    setDetails(details: DetalleMantenerAsiento[]) {
        this.detalle.set(details)
    }

    crearDataCalcular(data?: CalcularTotales[]) {
        this.totales.set(generarDataCalcularAsiento(data))
    }

    mergeDetalle(items: DetalleMantenerAsiento[]) {
        this.detalle.update(current => {
            const byItem = new Map(current.map(i => [i.item, i]))
            let counter = Math.max(0, ...byItem.keys())

            items.forEach(i => {
                if (i.item) {
                    byItem.set(i.item, { ...byItem.get(i.item), ...i })
                } else {
                    byItem.set(++counter, { ...i, item: counter })
                }
            })
            return [...byItem.values()]
        })
    }

    getSelected = () => this.selectedItems().map(i => i.data.item)
    
    dropItems = (items:number[]) => {
        this.detalle.update(current => {
            const unique = current.filter(i => !items.includes(i.item))
            reiniciarIndices(unique, 'item')
            return unique
        })
    }

    cleanSelected = () => this.selectedItems.set([])
    
    
}