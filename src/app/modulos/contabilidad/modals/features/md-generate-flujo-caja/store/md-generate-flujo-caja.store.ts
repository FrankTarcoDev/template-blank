import { computed, Injectable, signal } from "@angular/core";
import { FlujoCaja } from "@configuracion/flujo-caja/models/flujo-caja.model";
import { UnidadNegocio } from "@configuracion/unidad-negocio/models/unidad-negocio.model";
import { CuentasPorLibros } from "@contabilidad/configuracion/cuentas-x-libro/models/cuentas-por-libros";
import { CabeceraMantenerAsiento, DetalleMantenerAsiento } from "@contabilidad/mantener-asiento/models/mantener-asiento-request";
import { FlujoCajaOperacion, RegistroFlujoCaja } from "@contabilidad/modals/models/flujo-caja.model";
import { CAJA_ORI } from "../md-generate-flujo-caja.component";
import { formatCompr010 } from "@contabilidad/shared/utils/fn-format-compr010";

@Injectable()
export class MdGenerateFlujoCajaStore {

    lstFlujos = signal<FlujoCaja[]>([])
    lstUnidades = signal<UnidadNegocio[]>([])
    lstCuentas = signal<CuentasPorLibros[]>([])

    header = signal<FlujoCajaOperacion>({})

    pagarList = signal<DetalleMantenerAsiento[]>([])
    deposito = signal<DetalleMantenerAsiento>(null)
    distribucionPago = signal<number[]>([])

    importeTotalMN = computed(() => this.header()?.importeMN || 0 )
    importeTotalME = computed(() => this.header()?.importeME || 0 )

    dataList = signal<RegistroFlujoCaja[]>([])
    haveData = computed(() => this.dataList().length > 0 )

    cambioDolaresMode = signal<boolean>(false)

    liquidarMode = signal<boolean>(false)

    setCambioDolaresMode(mode:boolean) {
        this.cambioDolaresMode.set(mode)
    }

    setLiquidarMode(mode:boolean) {
        this.liquidarMode.set(mode)
    }

    setList(data:RegistroFlujoCaja[]) {
        this.dataList.set(data)
    }

    setPagarList(details:DetalleMantenerAsiento[]) {
        this.pagarList.set(details)
    }

    setDeposito(detail:DetalleMantenerAsiento) {
        this.deposito.set(detail)
    }

    setDistribucionPago(distribucion:number[]) {
        this.distribucionPago.set(distribucion)
    }

    setResources(flujos: FlujoCaja[], unidades: UnidadNegocio[], cuentas: CuentasPorLibros[]) {
        this.lstFlujos.set(flujos);
        this.lstUnidades.set(unidades);
        this.lstCuentas.set(cuentas);
    }

    setOperacionFlujo(deposito:DetalleMantenerAsiento, pagarList:DetalleMantenerAsiento[], cabecera: CabeceraMantenerAsiento, caja:string) {
        const { importe, moneda, impor01, impor02 } = deposito
        const { tipo, docu} = formatCompr010(caja)
        this.header.update( current => ({...current,
            concepto: cabecera.concep,
            importe: +importe,
            moneda,
            importeMN: +impor01,
            importeME: +impor02,
            operacion: pagarList?.length || 0,
            libro: cabecera.libro,
            periodo: cabecera.periodo,
            mes: cabecera.mes,
            asiento: cabecera.asiento,
            cajaori: caja ? CAJA_ORI.CAJA_CHICA : CAJA_ORI.MANTENER_ASIENTO,
            tipcaja: tipo,
            doccaja: docu,
            tipo,
            docume: docu
        }))
    }

    setDefectosFlujoCaja(flujo:FlujoCaja, unidad:UnidadNegocio) {
        const haveFlujo = !!flujo
        const haveUnidad = !!unidad
        this.header.update( current => ({... current, 
            codflu: haveFlujo ? flujo.codflu : current.codflu,
            desflu: haveFlujo ? flujo.descri : current.desflu,
            disabledFlujo: haveFlujo,
            coduni: haveUnidad ? unidad.coduni : current.coduni,
            desuni: haveUnidad ? unidad.descri : current.desuni,
            disabledUnidad: haveUnidad
        }))
    }

    findDepositos = (details:DetalleMantenerAsiento[]) => details.filter(det => this.lstCuentas().some(cue => cue.cuenta == det.cuenta))


    
}