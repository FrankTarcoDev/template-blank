import { inject, Injectable } from "@angular/core"
import { TIPO_DOCUMENTO } from "@shared/utils/general/constantes"
import { Observable } from "rxjs"
import { GuiaInternaStrategy } from "../../../modulos/logistica/guia-interna-servicios-despacho/data-access/guia-interna-strategy.service"
import { OrdenCompraStrategy } from "modulos/logistica/orden-compra/data-access/orden-compra-strategy.service"
import { OrdenDevolucionStrategy } from "@comercial/orden-devolucion/data-access/orden-devolucion-strategy.service"
import { GuiaInternaProduccionStrategy } from "modulos/logistica/guia-interna-servicios-despacho/data-access/guia-interna-produccion-strategy.service"

export interface DocPadreStrategy {
    execute(params: {
        numint: number
        docFirst: any
    }): Observable<any>
}

export const DOC_PADRE_META: Partial<Record<TIPO_DOCUMENTO, { errorLabel: string }>> = {
    [TIPO_DOCUMENTO.GUIA_REMISION]: { errorLabel: 'guía remisión' },
    [TIPO_DOCUMENTO.GUIA_INTERNA]: { errorLabel: 'guía interna' },
    [TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION]: { errorLabel: 'guía interna por producción' },
    [TIPO_DOCUMENTO.ORDEN_COMPRA]: { errorLabel: 'orden de compra' },
    [TIPO_DOCUMENTO.ORDEN_DEVOLUCION]: { errorLabel: 'orden de devolución' }
}

@Injectable({ providedIn: 'root' })

export class DocPadreDispatcherService {

    private readonly guiaInternaStrategy = inject(GuiaInternaStrategy)
    private readonly guiaInternaProduccionStrategy = inject(GuiaInternaProduccionStrategy)
    private readonly ordenCompraStrategy = inject(OrdenCompraStrategy)
    private readonly ordenDevolucionStrategy = inject(OrdenDevolucionStrategy)

    private readonly strategies: Partial<Record<TIPO_DOCUMENTO, DocPadreStrategy>> = {
        [TIPO_DOCUMENTO.GUIA_INTERNA]: this.guiaInternaStrategy,
        [TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION]: this.guiaInternaProduccionStrategy,
        [TIPO_DOCUMENTO.ORDEN_COMPRA]: this.ordenCompraStrategy,
        [TIPO_DOCUMENTO.ORDEN_DEVOLUCION]: this.ordenDevolucionStrategy
    }

    getLabel(tipdocre: TIPO_DOCUMENTO): string { return DOC_PADRE_META[tipdocre]?.errorLabel ?? 'documento' }

    execute(config: {
        tipdocre: TIPO_DOCUMENTO
        numint: number
        docFirst?: any
        onSuccess: (data: any) => void
        onError: () => void
    }) {
        const strategy = this.strategies[config.tipdocre]

        if (!strategy) {
            console.warn('No hay estrategia para', config.tipdocre)
            return
        }

        strategy.execute({ numint: config.numint, docFirst: config.docFirst })
            .subscribe({
                next: config.onSuccess,
                error: config.onError
            })
    }
}