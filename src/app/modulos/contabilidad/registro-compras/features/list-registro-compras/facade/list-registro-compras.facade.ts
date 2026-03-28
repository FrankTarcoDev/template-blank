import { inject, Injectable } from '@angular/core';
import { ModalsContabilidadService } from '@contabilidad/modals/data-access/modals-contabilidad.service';
import { RegistroComprasManagerService } from '@contabilidad/registro-compras/data-access/registro-compras-manager.service';
import { pathEditCompras } from '@contabilidad/registro-compras/utils/routes-constantes';
import { ImpresionesContabilidadService } from '@contabilidad/shared/data-access/impresiones-contabilidad.service';
import { CONTABILIDAD_ACTIONS } from '@contabilidad/shared/utils/action-type';
import { DocumentosAdjuntosActionService } from '@shared/data-access/documentos-adjuntos-action.service';
import { PERMITE_MODIFICAR_CONTABILIDAD } from '@shared/utils/general/constantes-contabilidad';
import { firstValueFrom } from 'rxjs';
import { MANTENIMIENTO, to } from 'shared-tsi';
import { IDetraccion } from '@contabilidad/registro-compras/models/detraccion.store.interface';
import { RegistroComprasService } from '@contabilidad/registro-compras/data-access/registro-compras.service';
import { mapToUpdateDetraccion } from '@contabilidad/registro-compras/helper/mapToUpdateDetraccion';
import { mapToDUA } from '@contabilidad/registro-compras/helper/mapToDUA';
import { RegistroComprasResponse } from '@contabilidad/registro-compras/models/registro-compras-response';

@Injectable()
export class ListRegistroComprasFacade {
    private service = inject(RegistroComprasService)
    private manager = inject(RegistroComprasManagerService);
    private impresiones = inject(ImpresionesContabilidadService);
    private modals = inject(ModalsContabilidadService);
    private adjunto = inject(DocumentosAdjuntosActionService);

    private anularDescontabilizarMap = {
        [CONTABILIDAD_ACTIONS.DESCONTABILIZAR]: (tipo: number, docume: number) =>
            this.manager.descontabilizar(tipo, docume),
        [CONTABILIDAD_ACTIONS.ANULAR]: (tipo: number, docume: number) =>
            this.manager.anular(tipo, docume),
    };

    async anularDescontabilizar(
        tipo: number,
        docume: number,
        usecase: CONTABILIDAD_ACTIONS,
    ) {
        const action = this.anularDescontabilizarMap[usecase](tipo, docume);
        if (!action) return { ok: false, error: { error: 'Acción no válida' } };
        const [error, result] = await to(firstValueFrom(action));
        if (error) return { ok: false, error };
        return { ok: true, result };
    }

    impresionesApi(
        libro: string,
        periodo: number,
        mes: number,
        asiento: number,
        tipo: number,
        docume: number,
        usecase: number,
    ) {
        const mapImpresiones = {
            1: () =>
                this.impresiones.printAsientoContabilizadoPDF(
                    libro,
                    periodo,
                    mes,
                    asiento,
                ),
            2: () => this.impresiones.printCajaRendicionPDF(tipo, docume),
        };
        mapImpresiones[usecase]();
    }

    async openDetraccion(tipo:number, docume:number, data:IDetraccion){
        const modal = await this.modals.openDetracciónWithReturn(data, true)
        if(!modal) return { ok: false}
        const [error, result] = await to(firstValueFrom(this.manager.updateDetraccion(mapToUpdateDetraccion(tipo, docume, modal))))
        if(error) return { ok: false, error }
        return { ok: true, result }
    }

    async openDUA(data: RegistroComprasResponse) {
        const dua = mapToDUA(data)
        const modal = await this.modals.openDUA(dua)
        if(!modal) return { ok: false}
        const [error, result] = await to(firstValueFrom(this.manager.asignarDua(modal)))
        if(error) return { ok: false, error }
        return { ok: true, result }
    }

    openDetails(tipo: number, docume: number) {
        this.modals.openDetailRegistroCompras(`${tipo}-${docume}`);
    }

    openSire(planilla: string) {
        this.modals.openSireRegistroCompras(planilla);
    }

    openValidaSire(planilla: string) {
        this.modals.openValidaSireRegistroCompras(planilla);
    }

    openAdjuntos(tipo: number, docume: number) {
        this.adjunto.openAdjuntosCompr010(tipo, docume);
    }

    async getData(tipo: number, docume: number) {
        const [error, result] = await to(firstValueFrom(this.service.findByNumint(tipo,docume)))
        if(error) return { ok: false, error }
        return { ok: true, result }
    }

    async goToEditConta(
        tipo: number,
        docume: number,
        situac: number,
        usecase: MANTENIMIENTO,
    ) {
        const path =
            usecase == MANTENIMIENTO.CONTABILIZAR ? 'contabilizar' : 'modificar';
        if (!PERMITE_MODIFICAR_CONTABILIDAD.includes(situac))
            return {
                ok: false,
                error: `Solo se pueden ${path} registros en proceso.`,
            };
        return { ok: true, result: pathEditCompras(`${tipo}-${docume}`, usecase) };
    }
}
