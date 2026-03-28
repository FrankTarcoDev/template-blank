import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { tableHeaderCobrar, tableHeaderPagar, tableHeaderOperaciones } from '@cuentas-cobrar/planilla-shared/modals/features/md-ver-detalle-cxc/utils/datatable';
import { PlanillaCxcResponse } from '@cuentas-cobrar/planilla-shared/models/planilla-cxc.response';
import { PlanillaPagosService } from '@cuentas-pagar/planilla/planilla-pago/data-access/planilla-pagos.service';
import { CuentaPagarResponse } from '@cuentas-pagar/planilla/planilla-shared/models/cuenta-pagar-response.model';
import { MdGenericoComponent, NavTabsComponent, TabItemComponent, TableAdvanceComponent, InputComponent } from 'ng-components-tsi';

@Component({
  selector: 'app-md-ver-detalle-cxp',
    imports: [
    MdGenericoComponent,
    NavTabsComponent,
    TabItemComponent,
    TableAdvanceComponent,
    InputComponent,
    CommonModule
  ],
  templateUrl: './md-ver-detalle-cxp.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MdVerDetalleCxp {
  private readonly planillaPagosService = inject(PlanillaPagosService)
  title = 'Detalle de documento';
  wlabel = signal<number>(150);
  activeTab = signal<number>(1);
  cabecera = signal<CuentaPagarResponse>(null);
  tipoPlanilla = computed(() => `${this.cabecera().libro} - ${this.cabecera().deslibro}`);
  planilla = computed(() => `${this.cabecera().libro}-${this.cabecera().periodo}-${String(this.cabecera().mes).padStart(2, '0')}-${this.cabecera().secuencia}`);
  rxResource = rxResource({ loader: () => this.planillaPagosService.obtener(this.cabecera().libro, this.cabecera().periodo, this.cabecera().mes, this.cabecera().secuencia) })
  dataPlanillaLiquidacion = computed(() => this.rxResource.value() || null)
  doc_cliente = computed(() => this.dataPlanillaLiquidacion()?.doc_cliente || []);
  doc_proveedor = computed(() => this.dataPlanillaLiquidacion()?.doc_proveedor || []);
  operaciones = computed(() => this.dataPlanillaLiquidacion()?.depositos || []);
  totales = computed(() => this.dataPlanillaLiquidacion()?.totales || {});
  dataTab = signal<any>({
    cuentasPorPagar: { title: 'Cuentas por Pagar', active: 1 },
    cuentasPorCobrar: { title: 'Cuentas por Cobrar', active: 2 },
    operaciones: { title: 'Operaciones', active: 3 }
  });
  tableHeaderPagar = tableHeaderPagar
  tableHeaderCobrar = tableHeaderCobrar
  tableHeaderOperaciones = tableHeaderOperaciones
}
