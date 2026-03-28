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
export class ReporteRetencionProveedorFactory implements ReporteRetencionFactory {

    private toast = inject(ToastService)
    private recursos = inject(RecursosService)
    private impresiones = inject(ImpresionesRetencionesService)
    private descargas = inject(DescargasRetencionesService)

    config: ConfigReporteRetencionGenerico = { showProveedor:true, showRangoMeses:true, showDownload:true };
    sender: ReportesRetencion = {
        allDisabledProveedor:true,
        periodo: this.recursos.getPeriodoActual(),
        mdesde: this.recursos.getMesActual(),
        mhasta: this.recursos.getMesActual(),
    };

    validar = () => {
        const { periodo,mdesde, mhasta, disabledProveedor, allDisabledProveedor } = this.sender
        if (!validaPeriodo(periodo)) return showError(this.toast, 'El periodo ingresado no es válido.')
        if (!validaMes(mdesde)) return showError(this.toast, 'El mes desde ingresado no es válido.')
        if (!validaMes(mhasta)) return showError(this.toast, 'El mes hasta ingresado no es válido.')
        if (mdesde > mhasta) return showError(this.toast, 'El mes desde no puede ser mayor al mes hasta.')
        if (!allDisabledProveedor && !disabledProveedor) return showError(this.toast, 'Debe seleccionar un proveedor o marcar la opción de todos.')
        return true
    };

    print = () => {
        if(!this.validar()) return
        const { codpro, periodo, mdesde, mhasta } = this.sender
        this.impresiones.printRegistrosProveedor(codpro, periodo, mdesde, mhasta)
    }

    download = () => {
        if(!this.validar()) return
        const { codpro, periodo, mdesde, mhasta } = this.sender
        this.descargas.downloadRegistrosProveedor(codpro, periodo, mdesde, mhasta)
    }

}