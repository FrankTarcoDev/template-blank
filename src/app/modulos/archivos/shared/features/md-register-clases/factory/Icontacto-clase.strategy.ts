import { ClaseStrategy } from "./Iclase-strategy";
import { Observable } from "rxjs";
import { ContactoDetalleService } from "@archivos/contacto/data-access/contacto-detalle.service";
import { keyMapClases } from "@archivos/shared/utils/constantes";
import { ARCHIVOS_TYPE } from "@archivos/shared/utils/constantes-mantenimientos";
import { ClaseCodigoGenerico } from "@archivos/shared/models/clase-codigo.model";

export class ContactoClaseStrategy implements ClaseStrategy {

    constructor(
        private service: ContactoDetalleService,
    ) { }

    keyMap = keyMapClases[ARCHIVOS_TYPE.CONTACTOS]

    loadClases(): Observable<ClaseCodigoGenerico[]> {
        return this.service.findAllClases()
    }

    loadCodigos(clase: string): Observable<ClaseCodigoGenerico[]> {
        return this.service.findAllCodigosByClase(clase)
    }
}