import { ReportesRetencion } from "@contabilidad/retencion/models/reportes-retencion";
import { ConfigReporteRetencionGenerico } from "../reportes-retencion-generico.component";

export interface ReporteRetencionFactory {

    config:ConfigReporteRetencionGenerico
    sender: ReportesRetencion
    validar: () => boolean;
    print: () => void;
    download?: () => void;

}