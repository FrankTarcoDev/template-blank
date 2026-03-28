import { inject, Injectable } from "@angular/core";
import { ReporteRetencionFactory } from "./reporte-retencion.factory";
import { ConfigReporteRetencionGenerico } from "../reportes-retencion-generico.component";
import { validaMes, validaPeriodo } from "@shared/utils/general/validaciones";
import { ReportesRetencion } from "@contabilidad/retencion/models/reportes-retencion";
import { showError, ToastService } from "ng-components-tsi";
import { RecursosService } from "@shared/data-access/recursos.service";
import { ImpresionesRetencionesService } from "@contabilidad/retencion/data-access/impresiones-retenciones.service";
import { DescargasRetencionesService } from "@contabilidad/retencion/data-access/descargas-retenciones.service";

@Injectable({ providedIn: 'root' })
export class ReporteRetencionRegistroFactory implements ReporteRetencionFactory {

    private toast = inject(ToastService)
    private recursos = inject(RecursosService)
    private impresiones = inject(ImpresionesRetencionesService)
    private descargas = inject(DescargasRetencionesService)

    config: ConfigReporteRetencionGenerico = { showProveedor: true, showMes: true, showDownload:true };
    sender: ReportesRetencion = {
        allDisabledProveedor: true,
        periodo: this.recursos.getPeriodoActual(),
        mes: this.recursos.getMesActual()
    };

    validar = () => {
        const { periodo, mes, disabledProveedor, allDisabledProveedor } = this.sender
        if (!validaPeriodo(periodo)) return showError(this.toast, 'El periodo ingresado no es válido.')
        if (!validaMes(mes)) return showError(this.toast, 'El mes desde ingresado no es válido.')
        if (!allDisabledProveedor && !disabledProveedor) return showError(this.toast, 'Debe seleccionar un proveedor o marcar la opción de todos.')
        return true
    };

    print = () => {
        if (!this.validar()) return
        const { codpro, periodo, mes } = this.sender
        this.impresiones.printRegistrosRegistro(codpro, periodo, mes)
    }

    download = () => {
        if (!this.validar()) return
        const { codpro, periodo, mes } = this.sender
        this.descargas.downloadRegistrosRegistro(codpro, periodo, mes)
    }

}