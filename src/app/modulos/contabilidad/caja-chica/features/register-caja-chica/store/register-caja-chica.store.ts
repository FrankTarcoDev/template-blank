import { computed, inject, Injectable, signal } from "@angular/core";
import { CajaChicaSaldo } from "@contabilidad/caja-chica/models/caja-chica-saldo";
import { IRegisterCajaChicaStore } from "@contabilidad/caja-chica/models/IRegisterCajaChicaStore";
import { ESTADOS_CAJA } from "@shared/utils/general/constantes-contabilidad";
import { SesionService } from "core-tsi";
import { FACTORES } from "shared-tsi";


@Injectable()
export class RegisterCajaChicaStore {

    private sesion = inject(SesionService)
    readonly ESTADOS_CAJA = ESTADOS_CAJA;

    data = signal<IRegisterCajaChicaStore>({ tipo: 603,moneda: 'PEN', asiento: 0, usuari: this.sesion.getCodUser(), nomuser: this.sesion.getSession()?.nombres })
    saldo = signal<CajaChicaSaldo>({})

    toogleApprove = signal<boolean>(false)
    enableRefConta = this.sesion.getFactorByKey(FACTORES.requiereReferenciaContable.key)
    enableSolicitudUsecase = this.sesion.getFactorByKey(FACTORES.activaEstadoSolicitudCajaChica.key) == 'S'

    enablePagado = computed(() => this.data()?.aprobado == ESTADOS_CAJA.EN_SOLICITUD )
    enableEnRendicion = computed(() => this.data()?.aprobado == ESTADOS_CAJA.PAGADO )
    enableAprobar = computed(() => this.data()?.aprobado == ESTADOS_CAJA.DESAPROBADO || this.data()?.aprobado == ESTADOS_CAJA.EN_RENDICION )
    enableDesaprobar = computed(() => this.data()?.aprobado == ESTADOS_CAJA.APROBADO )

    initData(fecha: string, tipcam: string, libro:string, periodo:number, mes: number) {
        this.data.update(current => ({
            ...current,
            libro,
            periodo,
            mes,
            femisi: fecha,
            tcambio: tipcam
            
        }))
    }

    setAllData(data:IRegisterCajaChicaStore) {
        this.data.set(data)
    }

    setAfterSave(docume:number, asiento:number, situac:number, aprobado:string) {
        this.data.update(current => ({...current, docume, asiento, situac, aprobado }))
    }

    setCambio(tcambio: string | number) {
        this.data.update(state => ({ ...state, tcambio }))
    }
    
    setSaldo(saldo:CajaChicaSaldo) {
        this.saldo.set(saldo)
    }

    setAprobado(estado:string) {
        this.data.update(state => ({ ...state, aprobado: estado }))
    }
}