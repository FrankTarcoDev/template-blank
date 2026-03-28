import { inject, Injectable } from "@angular/core";
import { ReporteRetencionFactory } from "./reporte-retencion.factory";
import { PAGES_CONTABILIDAD_RETENCION } from "@contabilidad/retencion/utils/constantes";
import { ReporteRetencionProveedorFactory } from "./reporte-retencion-proveedor.factory";
import { ReporteRetencionRegistroFactory } from "./reporte-retencion-registro.factory";
import { ReporteRetencionLibroFactory } from "./reporte-retencion-libro.factory";

@Injectable({ providedIn: 'root' })
export class ReporteRetencionStrategy {

    private map = new Map<number, ReporteRetencionFactory>([
        [PAGES_CONTABILIDAD_RETENCION.POR_PROVEEDOR, inject(ReporteRetencionProveedorFactory)],
        [PAGES_CONTABILIDAD_RETENCION.POR_REGISTRO, inject(ReporteRetencionRegistroFactory)],
        [PAGES_CONTABILIDAD_RETENCION.LIBRO_RETENCIONES, inject(ReporteRetencionLibroFactory)],
    ])

    get(type: number): ReporteRetencionFactory {
        return this.map.get(type) ?? inject(ReporteRetencionProveedorFactory)
    }
}