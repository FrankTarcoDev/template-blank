import { computed, inject, Injectable, signal } from "@angular/core";
import { CajaChicaService } from "@contabilidad/caja-chica/data-access/caja-chica.service";
import { PlanillaPagosService } from "@cuentas-pagar/planilla/planilla-pago/data-access/planilla-pagos.service";
import { SesionService } from "core-tsi";
import { handleResource } from "ng-components-tsi";
import { FACTORES } from "shared-tsi";

@Injectable()
export class RecursosStore {

    private service = inject(CajaChicaService)
    private sesion = inject(SesionService)
    private pagosService = inject(PlanillaPagosService)

    canApprove = signal<boolean>(this.sesion.getFactorByKey(FACTORES.aprobacionDeOperacionesEnCXP.key))
    approveTrigger = computed(() => this.canApprove() ? true : null)
    rxUserApprove = handleResource(() => this.pagosService.getUserApprove(), this.approveTrigger)
    lstUserApprove = computed(() => this.rxUserApprove.value() || [])

    rxResources = handleResource(() => this.service.findAllResources())
    recursosFinalize = computed(() => !!this.rxResources.value())

    lstPersonal = computed(() => this.rxResources.value()?.personales || [])
    lstCCostos = computed(() => this.rxResources.value()?.tcCostos || [])
    lstMonedas = computed(() => this.rxResources.value()?.monedas || [])
    lstCtapago = computed(() => this.rxResources.value()?.cuentasPago || [])
    lstMpagos = computed(() => this.rxResources.value()?.mPagos || [])
    lstLibros = computed(() => this.rxResources.value()?.tLibros || [])
    lstAreas = computed(() => this.rxResources.value()?.areas || [])

    lstMotivos = [
        { codigo: 1, descri: 'Caja chica' },
        { codigo: 2, descri: 'Gastos de viaje' },
        { codigo: 3, descri: 'Entregas a rendir' },
        { codigo: 5, descri: 'Regularización' }
    ]

    lstEstados = [
        { codigo: 'B', descri: 'En solicitud' },
        { codigo: 'C', descri: 'Pagado' },
        { codigo: 'A', descri: 'En rendición' },
        { codigo: 'S', descri: 'Aprobado', group: 1 },
        { codigo: 'N', descri: 'Desaprobado', group: 1 },
        { codigo: 'F', descri: 'Contabilizado' }
    ]
}