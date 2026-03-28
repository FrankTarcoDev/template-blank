import { computed, Injectable, signal } from "@angular/core";
import { CajaChicaDetalleFunciones, opcionesDetalleCajaChica } from "@contabilidad/caja-chica/helper/crear-opciones-menu-det-list";
import { DetalleCajaChica } from "@contabilidad/caja-chica/models/caja-chica-request";
import { datatableDetalleCajaChica } from "@contabilidad/caja-chica/utils/datatable";
import { SITUACIONES } from "@shared/utils/general/constantes-contabilidad";
import { renderSituacContabilidad } from "@shared/utils/general/render-table";
import { SelectedRow } from "ng-components-tsi";

@Injectable()
export class DetalleCajaChicaStore {

    data = signal<DetalleCajaChica[]>([])
    count = computed(() => this.data().length)
    enabledContabilizar = computed(() => this.canContabilizar(this.data()))

    selectedItems = signal<SelectedRow<DetalleCajaChica>[]>([])
    countSelected = computed(() => this.selectedItems().length)

    tableHeader = datatableDetalleCajaChica
    condicionesCeldas = [renderSituacContabilidad]

    disabledCheckRule = (row: DetalleCajaChica) => row.situac == SITUACIONES.CONTABILIZADO

    setDetalle(detail: DetalleCajaChica[]) {
        this.data.set(detail)
    }

    canContabilizar(data: DetalleCajaChica[]): boolean {
        const noAnulados = data.filter(item => item.situac != SITUACIONES.ANULADO)
        if (noAnulados.length === 0) return false
        return noAnulados.every(item => item.situac == SITUACIONES.CONTABILIZADO)
    }
    
    getSelected() {
        const data = this.selectedItems().map(i => i.data)
        this.selectedItems.set([])
        return data
    }

}