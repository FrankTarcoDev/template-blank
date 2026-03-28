import { ClaseCodigoGenerico, Clases } from "@archivos/shared/models/clase-codigo.model"
import { Observable } from "rxjs"

export interface ClaseStrategy {
    loadClases(): Observable<Clases[]>
    loadCodigos(clase: string): Observable<ClaseCodigoGenerico[]>
    keyMap: any
    showAlerta?: (clase: string) => boolean
    textAlerta?: (clase: string) => string
}