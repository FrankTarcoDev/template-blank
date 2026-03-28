import { computed, inject, Injectable, signal, TemplateRef } from "@angular/core";
import { IConsultaConciliacion } from "@contabilidad/conciliacion-bancaria/models/IConsultaConciliacion";
import { Movimientos } from "@contabilidad/conciliacion-bancaria/models/movimientos.model";
import { OperacionesBancarias } from "@contabilidad/conciliacion-bancaria/models/operaciones-bancarias.model";
import { TAB_TYPE } from "@contabilidad/conciliacion-bancaria/utils/constantes";
import { datatableMovimientosCB } from "@contabilidad/conciliacion-bancaria/utils/datatable";
import { CuentasPorLibroService } from "@contabilidad/configuracion/cuentas-x-libro/data-access/cuentas-por-libro.service";
import { MOTIVO_CUENTAS_POR_LIBRO } from "@contabilidad/configuracion/cuentas-x-libro/utils/constantes";
import { RecursosService } from "@shared/data-access/recursos.service";
import { handleResource } from "ng-components-tsi";
import { allMeses } from "shared-tsi";

@Injectable()
export class MainConciliacionBancariaStore {

    private cuentaService = inject(CuentasPorLibroService)
    private recursos = inject(RecursosService)

    rxCuentas = handleResource(() => this.cuentaService.findByMotivo(MOTIVO_CUENTAS_POR_LIBRO.CONCILIACION_BANCARIA))
    lstcuentas = computed(() => this.rxCuentas.value() ?? [])
    lstMeses = allMeses

    tableHeader = datatableMovimientosCB
    search = signal<IConsultaConciliacion>({
        periodo: this.recursos.getPeriodoActual(),
        mes: this.recursos.getMesActual()
    })

    movements = signal<Movimientos[]>([])
    operations = signal<OperacionesBancarias[]>([])

    no_movements = signal<Movimientos[]>([])
    no_operations = signal<OperacionesBancarias[]>([])

    dataTab = {
        'movimientos': { title: 'Movimientos contables', active: TAB_TYPE.MOVIMIENTOS },
        'operaciones': { title: 'Operaciones bancarias', active: TAB_TYPE.OPERACIONES_BANCARIAS },
        'movimientos_no_registrados': { title: 'Movimientos no registrados por el banco', active: TAB_TYPE.MOVIMIENTOS_NO_REGISTRADO_BANCO },
        'operaciones_no_conciliadas': { title: 'Operaciones bancarias no conciliadas', active: TAB_TYPE.OPERACIONES_NO_CONCILIADAS },
    } as const
    
    activeTab = signal<number>(TAB_TYPE.MOVIMIENTOS)


    setDetails(data: Movimientos[], usecase: TAB_TYPE) {
        if(usecase == TAB_TYPE.MOVIMIENTOS) {  this.movements.set(data); return; }
        this.no_movements.set(data);
    }

    setBankOperations(data: OperacionesBancarias[]) {
        const no_conciliados = data.filter(op => op.swchkconcilia != 'S');
        this.operations.set(data)
        this.no_operations.set(no_conciliados);
    }

    resetTables() {
        this.movements.set([]);
        this.operations.set([]);
        this.no_movements.set([]);
        this.no_operations.set([]);
    }

}