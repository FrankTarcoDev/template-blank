import { computed, inject, Injectable, ResourceStatus, signal } from "@angular/core";
import { PlanCuentasService } from "@archivos/plan-cuentas/data-access/plan-cuentas.service";
import { DocumentoService } from "@configuracion/documento/data-access/documento.service";
import { DocumentoResponse } from "@configuracion/documento/models/documento-response";
import { LibrosContables } from "@contabilidad/mantener-asiento/utils/constantes";
import { TIPO_DOCUMENTO } from "@shared/utils/general/constantes";
import { SesionService } from "core-tsi";
import { handleResource } from "ng-components-tsi";
import { getValueOfList, validaArray } from "shared-tsi";

@Injectable()
export class RegisterRetencionResourcesStore {

    private documentoService = inject(DocumentoService)
    private planCuentasService = inject(PlanCuentasService)
    private sesion = inject(SesionService)

    rxResources = handleResource(() => this.documentoService.findAllSeries(TIPO_DOCUMENTO.RETENCION))
    rxCuentas = handleResource(() => this.planCuentasService.findAllData())

    lstMonedas = this.sesion.getMonedas()
    lstSeries = computed(() => this.seriesResolver(this.rxResources.value()))
    lstSeriesExtemporaneas = computed(() => this.lstSeries().filter(s => s.docelec))
    lstCuentas = computed(() => this.rxCuentas.value() || [])
    id_cia = this.sesion.getIdCia()

    lstLibro = [
        { codlib: LibrosContables.REGISTRO_RETENCIONES, descri: 'REGISTRO DE RETENCIONES' }
    ]

    resourcesLoaded = computed(() =>
        this.rxResources.status() == ResourceStatus.Resolved &&
        this.rxCuentas.status() === ResourceStatus.Resolved
    );

    defaultSerie(extemporanea: boolean = false) {

        const list = extemporanea ? this.lstSeriesExtemporaneas() : this.lstSeries()
        const serie = getValueOfList(list, true, 'docdef')
        return serie ? serie.series : null
    }

    getCuenta(cuenta:string) {
        return getValueOfList(this.lstCuentas(), cuenta, 'cuenta')
    }

    seriesResolver(data: DocumentoResponse[]) {
        if (!validaArray(data)) return []
        return data.filter(d => d.activo)
    }

    validaSerie = (serie:string, extemporaneo: boolean = false) => {
        const lista = extemporaneo ? this.lstSeriesExtemporaneas() : this.lstSeries()
        return lista.some(s => s.series == serie)
    }
    

}