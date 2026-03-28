import { inject, Injectable } from "@angular/core";
import { DocPadreStrategy } from "@shared/data-access/comercial-logistica/doc-padre-dispatcher.service";
import { OrdenCompraService } from "./orden-compra.service";
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root' })

export class OrdenCompraStrategy implements DocPadreStrategy {

    private readonly ordenCompraService = inject(OrdenCompraService)

    execute({ numint }: { numint: number }): Observable<any> {
        return this.ordenCompraService.findByNumint(numint)
    }
}
