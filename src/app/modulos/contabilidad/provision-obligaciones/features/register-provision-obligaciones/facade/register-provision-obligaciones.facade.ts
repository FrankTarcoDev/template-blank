import { effect, inject, Injectable } from "@angular/core";
import { LibroContableService } from "@contabilidad/configuracion/libros-contables/data-access/libro-contable.service";
import { tsiResource } from "@shared/utils/general/utils-mover-update";
import { RegisterProvisionObligacionesStore } from "../store/register-provision-obligaciones.store";
import { ModalsCuentasPagarService } from "@cuentas-pagar/planilla/planilla-shared/modals/data-access/modals-cuentas-pagar.service";
import { mapToDetalleProvisionObligaciones } from "@contabilidad/provision-obligaciones/helper/mapToDetalleProvisionObligaciones";
import { DetalleProvisionObligacionesRequest } from "@contabilidad/provision-obligaciones/models/provision-obligaciones.request";
import { DescargasContabilidadService } from "@contabilidad/shared/data-access/descargas-contabilidad.service";
import { mapToProvisionObligacionesRequest } from "@contabilidad/provision-obligaciones/helper/mapToProvisionObligacionesRequest";
import { formatPlanilla, to, validaArray } from "shared-tsi";
import { firstValueFrom } from "rxjs";
import { ProvisionObligacionesService } from "@contabilidad/provision-obligaciones/data-access/provision-obligaciones.service";
import { ProvisionObligacionesManagerService } from "@contabilidad/provision-obligaciones/data-access/provision-obligaciones-manager.service";
import { ImportacionesContabilidadService } from "@contabilidad/shared/data-access/importaciones-contabilidad.service";
import { ADD_USECASE_VARIOS, ConfigRegistroDocumentoDocV } from "@cuentas-pagar/planilla/planilla-shared/modals/feature/md-registro-documento-doc-v/md-registro-documento-doc-v";
import { mapCabeceraProvisionToCabeceraPlanilla } from "@contabilidad/provision-obligaciones/helper/mapCabeceraProvisionToCabeceraPlanilla";
import { ModalsContabilidadService } from "@contabilidad/modals/data-access/modals-contabilidad.service";
import { ESTADOS_PLANILLA } from "@shared/utils/general/constantes-cxc";
import { STATUS_MODAL } from "@shared/utils/constantes-modal";

@Injectable()
export class RegisterProvisionObligacionesFacade {
    private modals = inject(ModalsContabilidadService)
    private importaciones = inject(ImportacionesContabilidadService)
    private manager = inject(ProvisionObligacionesManagerService)
    private service = inject(ProvisionObligacionesService)
    private service_lib = inject(LibroContableService)
    private store = inject(RegisterProvisionObligacionesStore)
    private modals_cxp = inject(ModalsCuentasPagarService)
    private descargas = inject(DescargasContabilidadService)

    rxLibros = tsiResource(() => this.service_lib.findByClase(18))

    constructor() {
        effect(() => {
            const success = this.rxLibros.success()
            if (!success) return
            this.store.setLibros(this.rxLibros.data())
        })
    }

    async loadDataApi(libro:string, periodo:number, mes:number, asiento:number) {
        return to(firstValueFrom(this.service.findByPlanilla(libro, periodo, mes, asiento)))
    }

    async loadData(planilla:string) {
        const {libro, periodo, mes, asiento} = formatPlanilla(planilla)
        const [ error , result] = await this.loadDataApi(libro, periodo, mes, asiento)
        if (error) return { ok: false, error }
        const { cabecera, documentos } = result
        this.store.loadTotal(mapCabeceraProvisionToCabeceraPlanilla(cabecera), documentos)
        return { ok: true}
    }

    async openNuevo(data?: DetalleProvisionObligacionesRequest) {
        const update = !!data
        const config:ConfigRegistroDocumentoDocV = { showMPago: false, showOperacion:false, showMoneda:true, showOP:false, clientData:false, usecase:ADD_USECASE_VARIOS.PROVISION}
        const modal = await this.modals_cxp.openDocumentoReturn(this.store.sender(), data, config)
        if(!modal) return
        const mapper = mapToDetalleProvisionObligaciones(modal, this.store.sender().tipcam, this.store.countDetails())
        this.store.updateDetails(mapper, update)
    }

    delete = (data: DetalleProvisionObligacionesRequest) => this.store.deleteItems([data])

    downloadFormatBlank = () => this.descargas.downloadFormatoProvisionObligacionesExcel()

    hasErrors = () => {
        const { dia, concepto } = this.store.sender()
        if (!dia) return 'El campo Dia es obligatorio.'
        if (!concepto) return 'El campo Concepto es obligatorio.'
        return null
    }

    async importProvision (file:File) {
        const {tipcam, tipmon} = this.store.sender()
        const response = await this.importaciones.importProvisionObligaciones(file, tipmon, tipcam)
        if(!response.ok) {
              if(response.error) return response
        }
        this.store.loadDetails(response.list)
        return { ok: true}
    }

    async save() {
        const update = this.store.update()
        const mapper = mapToProvisionObligacionesRequest(this.store.sender(), this.store.details())
        const api = update ? this.service.update(mapper) : this.service.save(mapper)
        const successMessage = update
        ? 'Provisión de obligaciones actualizada correctamente.'
        : 'Provisión de obligaciones registrada correctamente.'
        const [error, result] = await to(firstValueFrom(api))
        if (error) return { ok: false, error }

        if(!update) {
            this.store.afterSave(result.cabecera)
        }
        return { ok: true, message: successMessage }
    }

    async approbe () {
        const {libro, periodo, mes,asiento} = this.store.sender()
        const [ error, result ] = await this.loadDataApi(libro, periodo, mes, asiento)
        if (error) return { status: STATUS_MODAL.ERROR, error }
        if (!validaArray(result.documentos)) return { status: STATUS_MODAL.ERROR, error: 'No hay documentos para aprobar.' }
        const modal = await this.modals.aprobarProvisionObligaciones(result)
        if(!modal) return { status: STATUS_MODAL.CANCELLED}
        const isAprobado = modal == STATUS_MODAL.APPROBED
        if(isAprobado) this.store.setEstado(ESTADOS_PLANILLA.APROBADO)
        return { status: modal }
    }

    async account() {
        const mapper = mapToProvisionObligacionesRequest(this.store.sender(), this.store.details())
        const [error, _] = await to(firstValueFrom(this.manager.contabilizar(mapper)))
        if (error) return { ok: false, error }
        return { ok: true }
    }
    
}