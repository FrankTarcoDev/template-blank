import { computed, Injectable, signal, TemplateRef } from "@angular/core";
import { RetencionCabecera, RetencionDetalle } from "@contabilidad/retencion/models/retencion-request";
import { RetencionStore } from "@contabilidad/retencion/models/retencion-store";
import { datatableRetencionesDetalle } from "@contabilidad/retencion/utils/datatable";
import { MONEDAMAP } from "@shared/utils/general/constantes-contabilidad";
import { TableData } from "ng-components-tsi";
import { sumarValores } from "shared-tsi";

@Injectable()
export class MdEditContabilizarRetencionStore {

    header = signal<RetencionCabecera>({})
    detail = signal<RetencionDetalle[]>([])
    data = signal<RetencionStore>({})
    tableHeader = signal<TableData[]>(datatableRetencionesDetalle(null))

    totPago = computed(() => sumarValores(this.detail(), 'pago'))
    totRetencion = computed(() => sumarValores(this.detail(), 'retencion'))

    setCabecera(data:RetencionCabecera) {
        this.header.set(data)
    }

    setDetalle(detalle: RetencionDetalle[]) {
        this.detail.set(detalle)
    }

    setTipoCambio(tcambio:string | number) {
        this.data.update( current => ({...current, tcambio}) )
    }

    setStore(data:RetencionStore) {
        this.data.set(data)
    }

    setMonedaHeader(moneda:string) {
        this.tableHeader.update( tab => tab.map( col => ({...col, caption: col.fieldname == 'pago' ? `Pago ${MONEDAMAP[moneda]}` : col.caption}) ))
    }

    setInputTable(input:TemplateRef<any>) {
        this.tableHeader.update( tab => tab.map( col => ({...col, template: col.fieldname == 'pago' ? input : null}) ))
    }
}