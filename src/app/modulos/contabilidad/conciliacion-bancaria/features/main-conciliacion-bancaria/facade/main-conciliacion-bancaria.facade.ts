import { inject, Injectable, TemplateRef } from "@angular/core";
import { ConciliacionBancariaService } from "@contabilidad/conciliacion-bancaria/data-access/conciliacion-bancaria.service";
import { firstValueFrom } from "rxjs";
import { to } from "shared-tsi";
import { MainConciliacionBancariaStore } from "../store/main-conciliacon-bancaria.store";
import { TAB_TYPE } from "@contabilidad/conciliacion-bancaria/utils/constantes";
import { ModalsContabilidadService } from "@contabilidad/modals/data-access/modals-contabilidad.service";

@Injectable()
export class MainConciliacionBancariaFacade {

    private readonly service = inject(ConciliacionBancariaService);
    readonly store = inject(MainConciliacionBancariaStore);
    readonly modals = inject(ModalsContabilidadService)

    async search() {
        const usecase = this.store.activeTab();
        if([TAB_TYPE.MOVIMIENTOS, TAB_TYPE.MOVIMIENTOS_NO_REGISTRADO_BANCO].includes(usecase)) return this.searchMovements()
        return this.searchBankOperations();
    }

    async searchMovements() {
        const usecase = this.store.activeTab();
        const api = usecase == TAB_TYPE.MOVIMIENTOS ? this.service.getMovements(this.store.search()) : this.service.getMovementsUnRegister(this.store.search()); 
        const [error, result] = await to(firstValueFrom(api));
        if(error) {
            this.store.setDetails([], usecase)
            return {ok:false, error}
        }
        this.store.setDetails(result, usecase);
        return {ok:true, data: result};
    }

    async searchBankOperations() {
        const [error, result] = await to(firstValueFrom(this.service.getBankOperations(this.store.search())))
        if(error) {
            this.store.setBankOperations([]);
            return {ok:false, error}
        }
        this.store.setBankOperations(result);
        return {ok:true, data: result};
    }

    openModal = () => {
        const {cuenta, descuenta, disabledCuenta} = this.store.search()
        const cuentaSender = disabledCuenta ? cuenta : null
        const dCuentaSender = disabledCuenta ? descuenta : null
        this.modals.openModalSaldoInicialBanco(this.store.lstcuentas(), cuentaSender, dCuentaSender);
    }
    

    cleanTables = () => this.store.resetTables()
    

}