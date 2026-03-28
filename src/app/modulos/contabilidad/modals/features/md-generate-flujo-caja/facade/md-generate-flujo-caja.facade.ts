import { inject, Injectable } from "@angular/core";
import { FlujoCajaService } from "@configuracion/flujo-caja/data-access/flujo-caja.service";
import { CuentasPorLibroService } from "@contabilidad/configuracion/cuentas-x-libro/data-access/cuentas-por-libro.service";
import { MdGenerateFlujoCajaStore } from "@contabilidad-modals/features/md-generate-flujo-caja/store/md-generate-flujo-caja.store";
import { getValueOfList, to, validarVacioAndNull } from "shared-tsi";
import { firstValueFrom } from "rxjs";
import { UnidadNegocioService } from "@configuracion/unidad-negocio/data-access/unidad-negocio.service";
import { MOTIVO_CUENTAS_POR_LIBRO } from "@contabilidad/configuracion/cuentas-x-libro/utils/constantes";
import { MantenerAsientoService } from "@contabilidad/mantener-asiento/data-access/mantener-asiento.service";
import { DetalleMantenerAsiento, MantenerAsientoRequest } from "@contabilidad/mantener-asiento/models/mantener-asiento-request";
import { recalculateImportsAsienDet } from "@contabilidad/modals/helper/fn-recalculate-imports-asiendet";
import { RegistroFlujoCaja } from "@contabilidad/modals/models/flujo-caja.model";
import { mapAsientDetToFlujoCaja, mapAsientDetToFlujoCajaCambioDolares } from "@contabilidad/modals/helper/mapAsienDetToFlujoCaja";
import { hideSpinner, showSpinner } from "interceptor/peticion-api.interceptor";
import { ImpresionesContabilidadService } from "@contabilidad/shared/data-access/impresiones-contabilidad.service";
import { FormateadorService } from "ng-components-tsi";
import { datatableDetalleFlujoCaja } from "@contabilidad/modals/utils/datatable";
import { ModalsComercialLogisticaService } from "@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service";
import { ModalsContabilidadService } from "@contabilidad/modals/data-access/modals-contabilidad.service";
import { reiniciarIndices } from "@shared/modulos/comercial-logistica/utils/funciones";

@Injectable()
export class MdGenerateFlujoCajaFacade {

    private flujoCajaService = inject(FlujoCajaService)
    private unidadService = inject(UnidadNegocioService)
    private cuentasLibroService = inject(CuentasPorLibroService)
    private mantenerAsientoService = inject(MantenerAsientoService)
    private impresionesContabilidad = inject(ImpresionesContabilidadService)
    private readonly formateador = inject(FormateadorService)
    private readonly modalsComercial = inject(ModalsComercialLogisticaService)
    private readonly modalsContabilidad = inject(ModalsContabilidadService)

    private store = inject(MdGenerateFlujoCajaStore)

    async getResources() {
        const [error, result] = await to(firstValueFrom(this.flujoCajaService.findAll()))
        if (error) return { ok: false, error: { error: 'Error al obtener los flujos de caja.' } }

        const [errorUni, resultUni] = await to(firstValueFrom(this.unidadService.findAll()))
        if (errorUni) return { ok: false, error: { error: 'Error al obtener las unidades de negocio.' } }

        const [errorCuentas, resultCuentas] = await to(firstValueFrom(this.cuentasLibroService.findByMotivo(MOTIVO_CUENTAS_POR_LIBRO.CONCILIACION_BANCARIA)))
        if (errorCuentas) return { ok: false, error: { error: 'Error al obtener las cuentas para el flujo de caja.' } }

        this.store.setResources(result, resultUni, resultCuentas)
        return { ok: true }
    }

    async loadData(libro: string, periodo: number, mes: number, asiento: number) {
        const [error, result] = await to(firstValueFrom(this.mantenerAsientoService.findByAsiento(libro, periodo, mes, asiento)))
        if (error) return { ok: false, error }
        return { ok: true, result }
    }

    dataResolver(data: MantenerAsientoRequest, caja:string) {
        if (!data) return { ok: false }
        const { detalle } = data
        const depositos = this.store.findDepositos(detalle)

        if (depositos.length == 0) {
            return { ok: false, error: 'No hay documento de operacion bancaria, verificar la configuracion de cuentas por libros.' }
        }

        if( depositos.length == detalle.length) {
            this.usecaseCambioDolares(depositos, data, caja)
            return {ok: true}
        }

        if (depositos.length > 1) {
            const cuentas = depositos.map(de => de.cuenta).join(', ');
            const message = `No se puede generar flujo de caja, 
            de una planilla que tenga mas de una operacion bancaria relacionada 
            [ Operaciones Bancarias: ${cuentas} ], 
             favor de independizar cada operacion en difertenes planillas.`
            return { ok: false, error: message }
        }

        this.usecaseNormal(depositos, data, caja)

        // const deposito: DetalleMantenerAsiento = depositos[0]
        // const pagar = detalle.filter(deta => deta.dh != deposito.dh)
        // const lstImportesSoles = pagar.map(p => +p.impor01)
        // this.store.setPagarList(pagar)
        // this.store.setDeposito(deposito)
        // this.store.setDistribucionPago(this.distribuirPagoProporcional(lstImportesSoles))

        // this.setDefaults(cabecera.codflu, cabecera.coduni)
        // this.store.setOperacionFlujo(deposito, pagar, cabecera, caja)

        return { ok: true }
    }

    usecaseCambioDolares(depositos: DetalleMantenerAsiento[], data: MantenerAsientoRequest, caja:string){
        const { cabecera } = data
        const deposito: DetalleMantenerAsiento = depositos[0]
        const pagar = depositos
        this.store.setPagarList(pagar)
        this.store.setDeposito(deposito)
        this.setDefaults(cabecera.codflu, cabecera.coduni)
        this.store.setOperacionFlujo(deposito, pagar, cabecera, caja)
        this.store.setCambioDolaresMode(true)
    }

    usecaseNormal(depositos: DetalleMantenerAsiento[], data: MantenerAsientoRequest, caja:string) {
        const { cabecera, detalle } = data
        const deposito: DetalleMantenerAsiento = depositos[0]
        const pagar = detalle.filter(deta => deta.dh != deposito.dh)
        const lstImportesSoles = pagar.map(p => +p.impor01)
        this.store.setPagarList(pagar)
        this.store.setDeposito(deposito)
        this.store.setDistribucionPago(this.distribuirPagoProporcional(lstImportesSoles))
        this.setDefaults(cabecera.codflu, cabecera.coduni)
        this.store.setOperacionFlujo(deposito, pagar, cabecera, caja)
    }

    generateDetail(spinner: boolean = false) {
        if (spinner) {
            showSpinner()
            setTimeout(() => {
                hideSpinner()
            }, 700);
        }

        if(this.store.cambioDolaresMode()){
            const detFlujoCaja: RegistroFlujoCaja[] = mapAsientDetToFlujoCajaCambioDolares(this.store.pagarList(), this.store.header())
            this.store.setList(this.formateador.procesarLista(detFlujoCaja, datatableDetalleFlujoCaja))
            return;
        }
        
        const recalculate: DetalleMantenerAsiento[] = recalculateImportsAsienDet(this.store.pagarList(), this.store.distribucionPago(), this.store.deposito())
        const detFlujoCaja: RegistroFlujoCaja[] = mapAsientDetToFlujoCaja(recalculate, this.store.deposito(), this.store.header())
        this.store.setList(this.formateador.procesarLista(detFlujoCaja, datatableDetalleFlujoCaja))
    }

    distribuirPagoProporcional(deuda: number[]): number[] {
        const total = deuda.reduce((acc, deu) => acc + deu, 0);
        return deuda.map(recibo => (recibo / total) * 100);
    }

    setDefaults(codflu: number, coduni: number) {
        const flujo = this.store.lstFlujos()
        const unidad = this.store.lstUnidades()
        const findFlujo = codflu ? getValueOfList(flujo, codflu, 'codflu') : getValueOfList(flujo, 'S', 'defaul')
        const findUnidad = coduni ? getValueOfList(unidad, coduni, 'coduni') : getValueOfList(unidad, 'S', 'defaul')
        this.store.setDefectosFlujoCaja(findFlujo, findUnidad)
    }

    async save() {
        const { ok, message } = this.validate()
        if (!ok) return { ok, error: { error: message } }
        const [error, _] = await to(firstValueFrom(this.flujoCajaService.save(this.store.dataList())))
        if (error) return { ok: false, error }
        this.store.setLiquidarMode(true)
        return { ok: true }
    }

    async liquidar() {
        const { ok, message } = this.validate()
        if (!ok) return { ok, error: { error: message } }
        const send = this.store.dataList().map(item => ({ ...item, situac: 'B' }))
        const [error, _] = await to(firstValueFrom(this.flujoCajaService.update(send)))
        if (error) return { ok: false, error }
        return { ok: true }
    }

    validate() {
        if (!this.store.haveData()) {
            return { ok: false, message: 'No hay datos para guardar.' }
        }
        const nullFlujo = this.findRowNull(this.store.dataList(), 'codflu')
        if (nullFlujo.length > 0) {
            const mensaje = nullFlujo.length == 1 ? nullFlujo[0] : nullFlujo.join(', ')
            return { ok: false, message: `Es necesario seleccionar el flujo de caja en la fila: ${mensaje}` }
        }
        const nullUnidad = this.findRowNull(this.store.dataList(), 'coduni')
        if (nullUnidad.length > 0) {
            const mensaje = nullUnidad.length == 1 ? nullUnidad[0] : nullUnidad.join(', ')
            return { ok: false, message: `Es necesario seleccionar la unidad de negocio en la fila: ${mensaje}` }
        }
        return { ok: true }
    }

    private findRowNull(list: RegistroFlujoCaja[], key: string) {
        return list.reduce((acc, item, index) => {
            if (!validarVacioAndNull(item[key])) acc.push(index + 1);
            return acc;
        }, []);
    }

    openReplicarRegistro(row: RegistroFlujoCaja) {
        this.modalsComercial.openReplicarRegistro<number>((result) => this.openModalDividirMonto(row, result, this.store.header().moneda))
    }

    openModalDividirMonto(row: RegistroFlujoCaja, cantidad: number, moneda: string) {
        this.modalsContabilidad.openModalDividirMontoDinamico<RegistroFlujoCaja[]>(row, cantidad, moneda, (result: RegistroFlujoCaja[]) => this.insertarLista(row.item, result))
    }
    
    insertarLista(afterItem: number, nuevosItems: RegistroFlujoCaja[]) {
        if (!nuevosItems.length) return

        this.store.dataList.update(current => {
            const lista = [...current]
            const index = lista.findIndex(r => r.item === afterItem)
            if (index === -1) return current
            lista.splice(index, 1, ...nuevosItems)
            reiniciarIndices(lista, 'item')
            const listaNueva = (lista as any[]).map(({ idListTsi, ...rest }) => ({...rest})) // NECESARIO ELIMINAR EL IDLISTTSI, PARA GENERAR NUEVOS..
            return this.formateador.procesarLista(listaNueva, datatableDetalleFlujoCaja)
        })
    }

    printAsientoContabilizado() {
        const { libro, periodo, mes, asiento } = this.store.header()
        this.impresionesContabilidad.printAsientoContabilizadoPDF(libro, periodo, mes, asiento)
    }
}