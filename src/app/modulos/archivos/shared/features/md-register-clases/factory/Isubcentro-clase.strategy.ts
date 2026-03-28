import { ARCHIVOS_TYPE } from "@archivos/shared/utils/constantes-mantenimientos";
import { ClaseStrategy } from "./Iclase-strategy";
import { SubcentroCostoDetalleService } from "@archivos/subcentro-costo/data-access/subcentro-costo-detalle.service";
import { Observable } from "rxjs";
import { keyMapClases } from "@archivos/shared/utils/constantes";
import { ClaseCodigoGenerico, Clases } from "@archivos/shared/models/clase-codigo.model";

export class SubCentroClaseStrategy implements ClaseStrategy {

    constructor(
        private service: SubcentroCostoDetalleService,
        private tipcli: string
    ) { }

    keyMap = keyMapClases[ARCHIVOS_TYPE.SUBCENTRO]

    loadClases(): Observable<Clases[]> {
        return this.service.findAllClases(this.tipcli)
    }

    loadCodigos(clase: string): Observable<ClaseCodigoGenerico[]> {
        return this.service.findAllClasesCodigos(this.tipcli, Number(clase))
    }
}