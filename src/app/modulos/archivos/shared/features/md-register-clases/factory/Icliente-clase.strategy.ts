import { ClienteDetalleService } from "@archivos/cliente/mantenimiento/data-access/cliente-detalle.service";
import { ClaseStrategy } from "./Iclase-strategy";
import { Observable } from "rxjs";
import { keyMapClases } from "@archivos/shared/utils/constantes";
import { ARCHIVOS_TYPE } from "@archivos/shared/utils/constantes-mantenimientos";
import { ClaseCodigoGenerico, Clases } from "@archivos/shared/models/clase-codigo.model";

export class ClienteClaseStrategy implements ClaseStrategy {

    constructor(
        private service: ClienteDetalleService,
    ) { }

    keyMap = keyMapClases[ARCHIVOS_TYPE.CLIENTE]
    
    loadClases(): Observable<Clases[]> {
        return this.service.findAllClases()
    }

    loadCodigos(clase: string): Observable<ClaseCodigoGenerico[]> {
        return this.service.findAllClasesCodigos(clase)
    }
}