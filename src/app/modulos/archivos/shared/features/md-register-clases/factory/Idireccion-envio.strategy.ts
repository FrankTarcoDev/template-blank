import { DireccionEnvioService } from "@archivos/cliente/mantenimiento/data-access/direccion-envio.service";
import { Observable } from "rxjs";
import { ClaseStrategy } from "./Iclase-strategy";
import { keyMapClases } from "@archivos/shared/utils/constantes";
import { ARCHIVOS_TYPE } from "@archivos/shared/utils/constantes-mantenimientos";
import { ClaseCodigoGenerico } from "@archivos/shared/models/clase-codigo.model";

export class DireccionEnvioStrategy implements ClaseStrategy {

    constructor(
        private service: DireccionEnvioService,
    ) { }

    keyMap = keyMapClases[ARCHIVOS_TYPE.DIRECCION_ENVIO]

    loadClases(): Observable<ClaseCodigoGenerico[]> {
        return this.service.findAllClases()
    }

    loadCodigos(clase: string): Observable<ClaseCodigoGenerico[]> {
        return this.service.findAllCodigosByClase(clase)
    }
}