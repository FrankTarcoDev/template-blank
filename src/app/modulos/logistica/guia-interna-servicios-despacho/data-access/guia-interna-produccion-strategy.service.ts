import { inject, Injectable } from "@angular/core"
import { DocPadreStrategy } from "../../../../shared/data-access/comercial-logistica/doc-padre-dispatcher.service"
import { GuiaInternaServiciosDespachoService } from "./guia-interna-servicios-despacho.service"
import { Observable } from "rxjs"

@Injectable({ providedIn: 'root' })

export class GuiaInternaProduccionStrategy implements DocPadreStrategy {

    private readonly guiaInternaService = inject(GuiaInternaServiciosDespachoService)

    execute({ numint }: { numint: number }): Observable<any> {
        return this.guiaInternaService.findByNumintGuiaInternaProduccion(numint)
    }
}
