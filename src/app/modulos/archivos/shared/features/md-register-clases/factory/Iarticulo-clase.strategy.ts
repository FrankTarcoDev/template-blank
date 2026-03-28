import { Observable } from "rxjs";
import { ClaseStrategy } from "./Iclase-strategy";
import { ArticuloDetalleService } from "@archivos/articulo/mantenimiento/data-access/articulo-detalle.service";
import { keyMapClases } from "@archivos/shared/utils/constantes";
import { ARCHIVOS_TYPE } from "@archivos/shared/utils/constantes-mantenimientos";
import { ClaseCodigoGenerico, Clases } from "@archivos/shared/models/clase-codigo.model";
import { CLASES_ARTICULO } from "@archivos/shared/utils/constantes-clases";

export class ArticuloClaseStrategy implements ClaseStrategy {

    constructor(
        private service: ArticuloDetalleService,
        private tipinv: number
    ) { }

    mapAlertas = {
        [CLASES_ARTICULO.IMPRIME_GLOSA]: 'Si el código está en “Sí”, al emitir un documento el artículo debe tener obligatoriamente una glosa. De lo contrario, al enviarlo a SUNAT, el documento será rechazado.'
    }

    enabledAlerta = new Set([CLASES_ARTICULO.IMPRIME_GLOSA])

    keyMap = keyMapClases[ARCHIVOS_TYPE.ARTICULO]
    showAlerta = (clase: string) => this.enabledAlerta.has(clase?.toString() as any)
    textAlerta = (clase: string) => this.mapAlertas[clase]

    loadClases(): Observable<Clases[]> {
        return this.service.findAllClases(this.tipinv)
    }

    loadCodigos(clase: string): Observable<ClaseCodigoGenerico[]> {
        return this.service.findAllClasesCodigos(this.tipinv, Number(clase))
    }
}