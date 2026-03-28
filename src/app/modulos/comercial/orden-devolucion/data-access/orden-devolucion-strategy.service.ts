import { inject, Injectable } from "@angular/core"
import { DocPadreStrategy } from "@shared/data-access/comercial-logistica/doc-padre-dispatcher.service"
import { OrdenDevolucionService } from "./orden-devolucion.service"
import { Observable } from "rxjs"

@Injectable({ providedIn: 'root' })

export class OrdenDevolucionStrategy implements DocPadreStrategy {

    private readonly ordenDevolucionService = inject(OrdenDevolucionService)

    execute({ numint }: { numint: number }): Observable<any> {
        return this.ordenDevolucionService.findByNumint(numint)
    }
}
