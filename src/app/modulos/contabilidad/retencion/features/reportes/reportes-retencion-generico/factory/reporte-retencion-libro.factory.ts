import { inject, Injectable } from "@angular/core";
import { ReporteRetencionFactory } from "./reporte-retencion.factory";
import { ConfigReporteRetencionGenerico } from "../reportes-retencion-generico.component";
import { validaMes, validaPeriodo } from "@shared/utils/general/validaciones";
import { ReportesRetencion } from "@contabilidad/retencion/models/reportes-retencion";
import { showError, ToastService } from "ng-components-tsi";
import { RecursosService } from "@shared/data-access/recursos.service";
import { ImpresionesRetencionesService } from "@contabilidad/retencion/data-access/impresiones-retenciones.service";

@Injectable({ providedIn: 'root' })
export class ReporteRetencionLibroFactory implements ReporteRetencionFactory {

    private toast = inject(ToastService)
    private recursos = inject(RecursosService)
    private impresiones = inject(ImpresionesRetencionesService)

    config: ConfigReporteRetencionGenerico = { showMes:true};
    sender: ReportesRetencion = {
        periodo: this.recursos.getPeriodoActual(),
        mes: this.recursos.getMesActual()
    };

    validar = () => {
        const { periodo, mes } = this.sender
        if (!validaPeriodo(periodo)) return showError(this.toast, 'El periodo ingresado no es válido.')
        if (!validaMes(mes)) return showError(this.toast, 'El mes ingresado no es válido.')
        return true
    };

    print = () => {
        if (!this.validar()) return
        const { periodo, mes } = this.sender
        this.impresiones.printLibroRetenciones(periodo, mes)
    };

}